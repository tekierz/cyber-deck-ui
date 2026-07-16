#!/usr/bin/env bash
# Launch the cyber-deck review UI for a project, reusing a healthy server.
set -euo pipefail

usage() {
  echo "Usage: $(basename "$0") <project-root> [--port N]" >&2
}

if [ "$#" -lt 1 ]; then
  usage
  exit 2
fi

PROJECT_ROOT=$1
shift
PORT=4909

while [ "$#" -gt 0 ]; do
  case "$1" in
    --port)
      if [ "$#" -lt 2 ]; then
        echo "Missing value for --port." >&2
        usage
        exit 2
      fi
      PORT=$2
      shift 2
      ;;
    *)
      echo "Unknown argument: $1" >&2
      usage
      exit 2
      ;;
  esac
done

case "$PORT" in
  ''|*[!0-9]*)
    echo "Port must be an integer between 1 and 65535." >&2
    exit 2
    ;;
esac
if [ "$PORT" -lt 1 ] || [ "$PORT" -gt 65535 ]; then
  echo "Port must be an integer between 1 and 65535." >&2
  exit 2
fi

if [ ! -d "$PROJECT_ROOT" ]; then
  echo "Project root is not a directory: $PROJECT_ROOT" >&2
  exit 1
fi
PROJECT_ROOT=$(cd "$PROJECT_ROOT" && pwd)

SCRIPT_DIR=$(cd "$(dirname "$0")" && pwd)
SERVER="$SCRIPT_DIR/deck-review-server.py"
REVIEW_HTML="$SCRIPT_DIR/../assets/review-tool/review.html"
STYLE_PACK_DIR="$SCRIPT_DIR/../assets/style-pack"

SESSION="$PROJECT_ROOT/.cyber-deck"
REVIEW_DIR="$SESSION/review"
SCREENS_DIR="$REVIEW_DIR/screens"
MANIFEST="$REVIEW_DIR/manifest.json"
ANNOTATIONS="$SESSION/annotations.json"
LOG="$SESSION/.review.log"
URL="http://127.0.0.1:$PORT/"
HEALTH_URL="http://127.0.0.1:$PORT/__deck_health__"

if [ ! -f "$SERVER" ]; then
  echo "Review server is missing: $SERVER" >&2
  exit 1
fi
if [ ! -f "$REVIEW_HTML" ]; then
  echo "Review UI is missing: $REVIEW_HTML" >&2
  exit 1
fi
if [ ! -d "$STYLE_PACK_DIR" ]; then
  echo "Style-pack directory is missing: $STYLE_PACK_DIR" >&2
  exit 1
fi
if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 is required but was not found on PATH." >&2
  exit 1
fi

mkdir -p "$SCREENS_DIR"
cp "$REVIEW_HTML" "$REVIEW_DIR/review.html"
rm -rf "$REVIEW_DIR/style-pack"
cp -R "$STYLE_PACK_DIR" "$REVIEW_DIR/style-pack"

# screens/ is the source of truth. Python handles filenames that need JSON
# escaping, and replacing a same-directory temporary file keeps the update atomic.
python3 - "$SCREENS_DIR" "$MANIFEST" <<'PY'
import json
import pathlib
import sys

screens_dir = pathlib.Path(sys.argv[1])
manifest_path = pathlib.Path(sys.argv[2])
modes = {
    ".png": "image",
    ".jpg": "image",
    ".jpeg": "image",
    ".webp": "image",
    ".html": "iframe",
}

screens = []
for path in sorted(screens_dir.iterdir(), key=lambda item: item.name):
    if not path.is_file():
        continue
    mode = modes.get(path.suffix.lower())
    if mode is None:
        continue
    screens.append(
        {
            "file": f"screens/{path.name}",
            "title": path.stem.replace("-", " ").replace("_", " ").upper(),
            "mode": mode,
        }
    )

document = {"screens": screens}
temporary = manifest_path.with_name(f".{manifest_path.name}.tmp")
temporary.write_text(json.dumps(document, separators=(",", ":")) + "\n", encoding="utf-8")
temporary.replace(manifest_path)
PY

health_check() {
  health_body=$(curl -sf --max-time 2 "$HEALTH_URL" 2>/dev/null) || return 1
  printf '%s' "$health_body" | python3 -c '
import json
import sys

try:
    body = json.load(sys.stdin)
except (ValueError, OSError):
    raise SystemExit(1)
raise SystemExit(0 if isinstance(body, dict) and body.get("app") == "cyber-deck-review" else 1)
' >/dev/null 2>&1
}

if ! health_check; then
  echo "Starting the cyber-deck review server..."
  nohup python3 "$SERVER" --root "$SESSION" --port "$PORT" >"$LOG" 2>&1 &

  attempts=0
  while [ "$attempts" -lt 60 ]; do
    if health_check; then
      break
    fi
    attempts=$((attempts + 1))
    sleep 0.5
  done

  if ! health_check; then
    echo "Review server did not come up within 30 seconds; see $LOG." >&2
    exit 1
  fi
fi

if command -v open >/dev/null 2>&1; then
  (open "$URL" >/dev/null 2>&1 &)
elif command -v xdg-open >/dev/null 2>&1; then
  (xdg-open "$URL" >/dev/null 2>&1 &)
else
  echo "Open this URL in a browser: $URL"
fi

# Keep these as the final lines: the calling agent parses them.
echo "Review URL: $URL"
echo "Annotations file: $ANNOTATIONS"
echo "Screens directory: $SCREENS_DIR"
