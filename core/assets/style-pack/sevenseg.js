/* ============================================================================
   CYBER-DECK STYLE PACK v2 — sevenseg.js
   Dependency-free true seven-segment SVG renderer. Every digit draws all seven
   segments; unlit ones stay visible at --cd-seg-off (the off-ghost principle),
   so the display reads as real LED hardware. Tones map to the phosphor voices;
   glow is the sanctioned drop-shadow halo. Idempotent — safe to call on every
   value update; it no-ops when value/tone/glow are unchanged.

   Usage:  window.cyberDeck.renderSevenSeg(el, "1,284.06", {
             tone: "display" | "ok" | "alarm" | "amber",  // default display
             glow: true                                     // default false
           });
   Supported glyphs: 0-9, minus, comma, period, colon, space.
   ========================================================================== */
(function () {
  "use strict";
  var ns = (window.cyberDeck = window.cyberDeck || {});
  var SVGNS = "http://www.w3.org/2000/svg";

  // Segment polygons a-g in an 11x18 cell (shared with the React renderer).
  var SEG = {
    a: "2,1 9,1 10,2 9,3 2,3 1,2",
    b: "10,2 11,3 11,8 10,9 9,8 9,3",
    c: "10,9 11,10 11,15 10,16 9,15 9,10",
    d: "2,15 9,15 10,16 9,17 2,17 1,16",
    e: "1,9 2,10 2,15 1,16 0,15 0,10",
    f: "1,2 2,3 2,8 1,9 0,8 0,3",
    g: "2,8 9,8 10,9 9,10 2,10 1,9"
  };
  var DIGITS = {
    "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc",
    "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg", "-": "g"
  };
  // tone -> [ lit token, off-ghost token, glow token ]
  var TONES = {
    display: ["--cd-display", "--cd-seg-off", "--cd-glow-display-seg"],
    ok: ["--cd-ok", "--cd-seg-off-green", "--cd-glow-ok-seg"],
    alarm: ["--cd-alarm", "--cd-seg-off-red", "--cd-glow-alarm-seg"],
    amber: ["--cd-amber", "--cd-seg-off-amber", "--cd-glow-amber-seg"]
  };

  function poly(points, fill) {
    var p = document.createElementNS(SVGNS, "polygon");
    p.setAttribute("points", points);
    p.setAttribute("fill", fill);
    return p;
  }
  function rect(x, y, w, h, fill) {
    var r = document.createElementNS(SVGNS, "rect");
    r.setAttribute("x", x); r.setAttribute("y", y);
    r.setAttribute("width", w); r.setAttribute("height", h);
    r.setAttribute("fill", fill);
    return r;
  }
  function makeSvg(viewBox, em) {
    var svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.style.display = "block";
    svg.style.height = "1em";
    svg.style.width = em || "auto";
    return svg;
  }

  function digitSvg(ch, lit, off) {
    var svg = makeSvg("0 0 11 18");
    var map = DIGITS[ch]; // undefined for space/unknown -> all segments dark
    Object.keys(SEG).forEach(function (name) {
      var on = map && map.indexOf(name) !== -1;
      svg.appendChild(poly(SEG[name], on ? lit : off));
    });
    return svg;
  }

  function punctSvg(ch, lit) {
    var svg = makeSvg("0 0 4 18", "0.22em");
    if (ch === ",") svg.appendChild(poly("0.5,15 3,15 2.2,18 0.2,18", lit));
    else if (ch === ".") svg.appendChild(rect(0.8, 14.6, 2.4, 2.4, lit));
    else { svg.appendChild(rect(0.8, 4, 2.4, 2.4, lit)); svg.appendChild(rect(0.8, 11.5, 2.4, 2.4, lit)); }
    return svg;
  }

  ns.renderSevenSeg = function (el, value, opts) {
    if (!el) return;
    opts = opts || {};
    var tone = TONES[opts.tone] ? opts.tone : "display";
    var glow = !!opts.glow;
    value = String(value == null ? "" : value);

    var key = tone + "|" + (glow ? "1" : "0") + "|" + value;
    if (el.__cdSeg === key) return; // idempotent: nothing changed
    el.__cdSeg = key;

    var cs = getComputedStyle(document.documentElement);
    var t = TONES[tone];
    var lit = cs.getPropertyValue(t[0]).trim() || "#39D7FF";
    var off = cs.getPropertyValue(t[1]).trim() || "rgba(57,215,255,0.08)";

    el.textContent = "";
    el.style.display = "inline-flex";
    el.style.alignItems = "flex-end";
    el.style.gap = "0.06em";
    el.style.lineHeight = "0";
    el.style.filter = glow ? "var(" + t[2] + ")" : "";
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", value);

    for (var i = 0; i < value.length; i += 1) {
      var ch = value[i];
      el.appendChild(ch === "," || ch === "." || ch === ":" ? punctSvg(ch, lit) : digitSvg(ch, lit, off));
    }
  };
})();
