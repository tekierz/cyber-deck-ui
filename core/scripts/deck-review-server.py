#!/usr/bin/env python3
"""Serve the cyber-deck review UI and its annotation write-back API."""

from __future__ import annotations

import argparse
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


HOST = "127.0.0.1"
HEALTH_PATH = "/__deck_health__"
ANNOTATIONS_PATH = "/__deck_annotations__"
MAX_BODY_BYTES = 2 * 1024 * 1024
ANNOTATIONS_WRITE_LOCK = threading.Lock()

INSTRUCTIONS = [
    "This file is written by the cyber-deck review tool and read by the Claude Code agent driving a design pass.",
    "Each entry in 'annotations' with resolved:false is a requested design change for the referenced screen region.",
    "Address each one (the design-convert or design-onboard skill describes the flow), then set resolved:true. Never delete entries — the trail is the review record.",
]

SCHEMA = {
    "id": "string, unique",
    "screen": "string, screen file path relative to the review dir, e.g. screens/dashboard.png",
    "kind": "pin | region",
    "x": "number, percent 0-100 (pin point or region left)",
    "y": "number, percent 0-100",
    "w": "number, percent (0 for pins)",
    "h": "number, percent (0 for pins)",
    "comment": "string, the user's note",
    "intent": "convert | restyle | keep | remove | question",
    "packItems": "string[] of style-pack item ids assigned to this element",
    "resolved": "boolean",
    "created": "ISO-8601",
    "updated": "ISO-8601",
}

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".gif": "image/gif",
}


def annotations_document(annotations: list[dict]) -> dict:
    """Build the canonical on-disk document with a trusted preamble."""
    return {
        "_instructions": INSTRUCTIONS,
        "_schema": SCHEMA,
        "annotations": annotations,
    }


def encode_json(value: object, *, pretty: bool = False) -> bytes:
    if pretty:
        text = json.dumps(value, ensure_ascii=False, indent=2) + "\n"
    else:
        text = json.dumps(value, ensure_ascii=False)
    return text.encode("utf-8")


class DeckReviewHandler(BaseHTTPRequestHandler):
    server_version = "cyber-deck-review/1.0"
    protocol_version = "HTTP/1.1"

    root: Path
    docroot: Path
    annotations_file: Path

    def parse_request(self) -> bool:
        """Apply the localhost-only request guard before dispatching any verb."""
        if not super().parse_request():
            return False
        if not self._local_origin_allowed():
            self._send_json({"error": "forbidden origin"}, status=403)
            return False
        return True

    @staticmethod
    def _local_host(value: str | None) -> bool:
        if not value:
            return False
        host = value.strip().lower()
        if host in ("localhost", "127.0.0.1"):
            return True
        for name in ("localhost", "127.0.0.1"):
            prefix = name + ":"
            if host.startswith(prefix) and host[len(prefix):].isdigit():
                return True
        return False

    def _local_origin_allowed(self) -> bool:
        if not self._local_host(self.headers.get("Host")):
            return False
        origin = self.headers.get("Origin")
        if origin is None:
            return True
        try:
            parsed = urlsplit(origin.strip())
            parsed_port = parsed.port
            return (
                parsed.scheme in ("http", "https")
                and parsed.hostname in ("localhost", "127.0.0.1")
                and self._local_host(parsed.netloc)
                and (parsed_port is None or 0 <= parsed_port <= 65535)
                and parsed.username is None
                and parsed.password is None
                and parsed.path in ("", "/")
                and not parsed.query
                and not parsed.fragment
            )
        except ValueError:
            return False

    def _path(self) -> str:
        return urlsplit(self.path).path

    def _send_bytes(
        self,
        payload: bytes,
        *,
        status: int = 200,
        content_type: str = "application/octet-stream",
        extra_headers: dict[str, str] | None = None,
    ) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for name, value in extra_headers.items():
                self.send_header(name, value)
        self.end_headers()
        self.wfile.write(payload)

    def _send_json(self, value: object, *, status: int = 200) -> None:
        self._send_bytes(
            encode_json(value),
            status=status,
            content_type="application/json; charset=utf-8",
        )

    def _send_error_json(self, status: int, message: str) -> None:
        self._send_json({"error": message}, status=status)

    def _get_annotations(self) -> None:
        if not self.annotations_file.exists():
            self._send_bytes(
                encode_json(annotations_document([]), pretty=True),
                content_type="application/json; charset=utf-8",
            )
            return
        try:
            payload = self.annotations_file.read_bytes()
        except OSError:
            self._send_error_json(500, "could not read annotations")
            return
        self._send_bytes(payload, content_type="application/json; charset=utf-8")

    def _read_body(self) -> bytes | None:
        raw_length = self.headers.get("Content-Length")
        try:
            length = int(raw_length) if raw_length is not None else 0
        except ValueError:
            self._send_error_json(400, "invalid Content-Length")
            return None
        if length < 0:
            self._send_error_json(400, "invalid Content-Length")
            return None
        if length > MAX_BODY_BYTES:
            self.close_connection = True
            self._send_bytes(
                encode_json({"error": "request body exceeds 2 MB limit"}),
                status=413,
                content_type="application/json; charset=utf-8",
                extra_headers={"Connection": "close"},
            )
            return None
        return self.rfile.read(length)

    def _post_annotations(self) -> None:
        body = self._read_body()
        if body is None:
            return
        try:
            annotations = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_error_json(400, "body must be valid JSON")
            return
        if not isinstance(annotations, list) or not all(
            isinstance(item, dict) for item in annotations
        ):
            self._send_error_json(400, "body must be an array of annotation objects")
            return

        document = annotations_document(annotations)
        payload = encode_json(document, pretty=True)
        temporary = self.annotations_file.with_suffix(".json.tmp")
        try:
            with ANNOTATIONS_WRITE_LOCK:
                temporary.write_bytes(payload)
                temporary.replace(self.annotations_file)
        except OSError:
            self._send_error_json(500, "could not write annotations")
            return
        self._send_json({"ok": True, "count": len(annotations)})

    def _serve_static(self) -> None:
        raw_path = self._path()
        if raw_path == "/":
            raw_path = "/review.html"
        try:
            relative_path = unquote(raw_path).lstrip("/")
            candidate = (self.docroot / relative_path).resolve()
        except (OSError, UnicodeError, ValueError):
            self._send_error_json(400, "invalid path")
            return

        if candidate != self.docroot and self.docroot not in candidate.parents:
            self._send_error_json(403, "path escapes review directory")
            return
        if not candidate.is_file():
            self._send_error_json(404, "file not found")
            return
        try:
            payload = candidate.read_bytes()
        except OSError:
            self._send_error_json(500, "could not read file")
            return
        content_type = CONTENT_TYPES.get(candidate.suffix.lower(), "application/octet-stream")
        self._send_bytes(payload, content_type=content_type)

    def do_GET(self) -> None:  # noqa: N802
        path = self._path().rstrip("/") or "/"
        if path == HEALTH_PATH:
            self._send_json({"ok": True, "app": "cyber-deck-review"})
        elif path == ANNOTATIONS_PATH:
            self._get_annotations()
        else:
            self._serve_static()

    def do_POST(self) -> None:  # noqa: N802
        if self._path().rstrip("/") == ANNOTATIONS_PATH:
            self._post_annotations()
        else:
            self._send_error_json(405, "method not allowed")

    def handle(self) -> None:
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, fmt: str, *args: object) -> None:
        pass


class QuietThreadingHTTPServer(ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, request: object, client_address: object) -> None:
        error = sys.exc_info()[1]
        if isinstance(error, (BrokenPipeError, ConnectionResetError)):
            return
        super().handle_error(request, client_address)


def main() -> int:
    parser = argparse.ArgumentParser(description="Serve a cyber-deck review session.")
    parser.add_argument("--root", required=True, type=Path, help="project .cyber-deck directory")
    parser.add_argument("--port", type=int, default=4909, help="listen port (default: 4909)")
    args = parser.parse_args()

    root = args.root.expanduser().resolve()
    if not root.is_dir():
        parser.error(f"--root is not a directory: {root}")
    if not 1 <= args.port <= 65535:
        parser.error("--port must be between 1 and 65535")

    DeckReviewHandler.root = root
    DeckReviewHandler.docroot = (root / "review").resolve()
    DeckReviewHandler.annotations_file = root / "annotations.json"

    server = QuietThreadingHTTPServer((HOST, args.port), DeckReviewHandler)
    print(f"cyber-deck review on http://{HOST}:{args.port}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped.", flush=True)
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
