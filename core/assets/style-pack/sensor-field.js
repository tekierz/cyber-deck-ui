/* ============================================================================
   CYBER-DECK STYLE PACK v2 — sensor-field.js
   Dependency-free ambient contour telemetry field. Draws a faint grid, a zero
   axis, and one nested-envelope trace per data channel, with a low-amplitude
   sine wobble that reads as a live signal. 30fps cap, pauses on document.hidden,
   and honors prefers-reduced-motion by painting ONE static frame then stopping.
   Colors default to --cd-* tokens (getComputedStyle) with opts overrides. Data
   is opts.series only — the helper never fabricates activity beyond the wobble.

   Usage:  var field = window.cyberDeck.mountSensorField(canvas, {
             series: [[...channelA], [...channelB]],  // numbers, any scale
             colors: ["#..", ...],   // optional per-channel override
             nesting: 5,             // nested envelopes per channel
             amplitude: 0.42,        // trace height as a fraction of canvas
             wobble: 0.004,          // wobble amplitude as a fraction
             grid: true, axis: true, glow: true, labels: true,
             scale: <number>         // optional; auto = max abs across series
           });
           field.stop();            // detach observers + loop
   ========================================================================== */
(function () {
  "use strict";
  var ns = (window.cyberDeck = window.cyberDeck || {});
  var FRAME_MS = 1000 / 30;

  function token(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  ns.mountSensorField = function (canvas, opts) {
    opts = opts || {};
    var ctx = canvas && canvas.getContext && canvas.getContext("2d");
    if (!ctx) return { stop: function () {} };

    var series = opts.series && opts.series.length ? opts.series : [[0, 0]];
    var nesting = opts.nesting == null ? 6 : opts.nesting;
    var ampFrac = opts.amplitude == null ? 0.43 : opts.amplitude;
    var wobbleFrac = opts.wobble == null ? 0.004 : opts.wobble;
    var showGrid = opts.grid !== false;
    var showAxis = opts.axis !== false;
    var showLabels = opts.labels !== false;
    var glow = opts.glow !== false;

    var fallbacks = [
      token("--cd-pos", "#56D168"), token("--cd-neg", "#FF5C49"),
      token("--cd-display", "#39D7FF"), token("--cd-chart-3", "#D14FA6"),
      token("--cd-chart-5", "#9B78E8")
    ];
    var colors = opts.colors || series.map(function (_, i) { return fallbacks[i % fallbacks.length]; });
    var gridColor = token("--cd-voice-dim", "#4A3D7A");
    var axisColor = token("--cd-ink", "#DDE3F0");
    var labelColor = token("--cd-voice", "#B18CFF");

    var scale = opts.scale;
    if (!scale) {
      scale = 1;
      series.forEach(function (s) { s.forEach(function (v) { scale = Math.max(scale, Math.abs(v)); }); });
    }

    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var reduced = motionQuery.matches;
    var dpr = 1, W = 1, H = 1, frame = 0, timer = 0;
    var start = performance.now();
    var visible = !document.hidden;
    var hiddenAt = visible ? null : start;
    var paused = 0;

    function motionTime(now) {
      return now - paused - (hiddenAt === null ? 0 : now - hiddenAt);
    }

    function resize() {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      W = Math.round(r.width * dpr);
      H = Math.round(r.height * dpr);
      canvas.width = W;
      canvas.height = H;
      draw(motionTime(performance.now()));
    }

    // One nested outline of a channel. Deeper nestings sit tighter to the axis
    // and fade out, like the phosphor bleed of a real contour scope.
    function envelope(values, color, depth, mid, amp, now) {
      var n = values.length;
      var nestScale = 1 - depth * 0.12;
      ctx.beginPath();
      for (var i = 0; i < n; i += 1) {
        var x = n <= 1 ? 0 : (W * i) / (n - 1);
        var wob = reduced ? 0 : Math.sin(now / 150 + i * 0.52 + depth) * H * wobbleFrac;
        var y = mid - (values[i] / scale) * amp * nestScale + wob;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.globalAlpha = Math.max(0.15, 0.9 - depth * 0.11);
      ctx.lineWidth = (depth === 0 ? 2 : 1) * dpr;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      var mid = H * 0.52;
      var amp = H * ampFrac;
      var pitch = 26 * dpr;
      var x;

      if (showGrid) {
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = dpr;
        ctx.globalAlpha = 0.14;
        for (var yu = mid - pitch; yu > 0; yu -= pitch) { ctx.beginPath(); ctx.moveTo(0, yu); ctx.lineTo(W, yu); ctx.stroke(); }
        for (var yd = mid + pitch; yd < H; yd += pitch) { ctx.beginPath(); ctx.moveTo(0, yd); ctx.lineTo(W, yd); ctx.stroke(); }
        ctx.globalAlpha = 1;
      }

      if (showAxis) {
        ctx.strokeStyle = axisColor;
        ctx.globalAlpha = 0.4;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (glow) ctx.shadowBlur = 9 * dpr;
      for (var c = 0; c < series.length; c += 1) {
        if (glow) ctx.shadowColor = colors[c];
        for (var d = nesting; d >= 0; d -= 1) envelope(series[c], colors[c], d, mid, amp, now);
      }
      ctx.shadowBlur = 0;

      if (showLabels) {
        ctx.fillStyle = labelColor;
        ctx.globalAlpha = 0.82;
        ctx.font = 9 * dpr + "px ui-monospace, monospace";
        ctx.textAlign = "right";
        x = W - 8 * dpr;
        ctx.fillText("+PK", x, mid - amp + 10 * dpr);
        ctx.fillText("0", x, mid - 3 * dpr);
        ctx.fillText("-PK", x, mid + amp - 2 * dpr);
        ctx.globalAlpha = 1;
      }
    }

    // setTimeout paces the loop to ~30fps regardless of refresh rate; rAF only
    // aligns the paint.
    function animate(raw) {
      frame = 0;
      if (!visible || reduced) return;
      draw(motionTime(raw));
      timer = window.setTimeout(function () { frame = requestAnimationFrame(animate); }, FRAME_MS);
    }

    function stopLoop() { if (frame) cancelAnimationFrame(frame); window.clearTimeout(timer); frame = 0; }

    function onVisibility() {
      var now = performance.now();
      visible = !document.hidden;
      if (!visible) { if (hiddenAt === null) hiddenAt = now; stopLoop(); return; }
      if (hiddenAt !== null) { paused += now - hiddenAt; hiddenAt = null; }
      if (!reduced && !frame) frame = requestAnimationFrame(animate);
    }

    function onMotion() {
      reduced = motionQuery.matches;
      if (reduced) { stopLoop(); draw(motionTime(performance.now())); }
      else if (visible && !frame) frame = requestAnimationFrame(animate);
    }

    var observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotion);
    resize();
    if (!reduced && visible) frame = requestAnimationFrame(animate);

    return {
      stop: function () {
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery.removeEventListener("change", onMotion);
        stopLoop();
      }
    };
  };
})();
