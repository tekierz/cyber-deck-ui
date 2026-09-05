---
name: make-it-dope
description: Maximalist cyber-deck design pass — push layering, motion, EVA vocabulary, and CRT texture to the ceiling on an existing screen or app while holding the accessibility and performance floors. For "go full command deck" / "make this look insane" requests.
disable-model-invocation: true
argument-hint: "[screen/route or path to focus on]"
---

# Make It Dope — the maximalist pass

Take UI that already exists (converted or not) and push every dial of the
cyber-deck language to its ceiling. This is a *design* pass: visual and
motion changes, not feature work.

**Prerequisites:** load the `cyber-deck` skill, and read
`${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/pack.json` — the pack's
items are your ammunition; `style-pack.css` + `motion.css` have the
starting-point CSS. `${CLAUDE_PLUGIN_ROOT}/demo/index.html` (especially
its Motion Lab view) shows every flourish at full throttle.

## Step 0 — Evidence first

If a browser tool is available (Playwright MCP, claude-in-chrome), run the
app and capture BEFORE screenshots of every screen you'll touch. The
deliverable at the end is before/after pairs.

Then enumerate the app's **real events** (sync started/finished, data
arrived, status changed, job progress, errors). Write the list down. This
is the motion budget — maximalism means more *motivated* motion, and this
list is every motivation you're allowed to use.

## The escalation checklist

Work through the design language section by section, taking each to its
ceiling:

- **§2 Depth** — at least 3 visible drawn planes per screen (focus
  instrument / context strokes / ambient telemetry) with real overlaps: a
  contour field bleeding under a readout, a status strip crossing two
  zones, callout boxes riding the telemetry. All on the flat ground —
  more overlap, never glass.
- **§3 Materials** — light up the hardware everywhere: every meter gets
  ghost blocks, every seven-seg gets its off-segment underlay, every LED
  exists even when dark. Add instruments where data deserves them:
  block-meter, eq-tower, dotted-leader manifest, magi-node cluster.
- **§5 Anti-bento** — a minimum of 4 of the 7 techniques per major screen:
  chamfers/notches, off-axis elements (±0.5–2°), irregular column rhythm,
  interlocking panels, container breaks, leader-line callouts, one
  organic counterweight.
- **§6 Motion, all eight classes** — a hook for EVERY event on your Step-0
  list (count-up, stream-in, scan-while-working, one attention pulse) PLUS
  the flourish tiers: ambient instrument motion up to the density budget
  (~4 live instruments, counted per §6), one **choreographed cycle**
  telling a real story (wire pulse → node acks, radar sweep, poll cascade),
  press feedback on every control, modal/toast entries, and a **boot
  sequence** (typed self-test + degauss) as the app's power-on. `motion.css`
  has all of these ready.
- **§7 EVA vocabulary** — all chrome labels in system-speak
  (`SYNC://REMOTE`, `LEDGER FIELD — NOMINAL`); MAGI-style status blocks
  for every real subsystem; HUD corner brackets and chamfered frames
  replace soft cards; the full hazard plate armed on genuine failures.
- **§8 Controls** — every operable element wears the language: inversion
  tabs/chips, latching tables with a hazard latch bar, toggle switches
  with state words, the block-caret on a hero input, voice-narrated
  loading, a `STANDBY` empty state, custom scrollbars.
- **§9 + §11 Texture & heroes** — scanlines + vignette, phosphor glow on
  every hero readout, chromatic offset on display headings only; the most
  important number on each screen gets the seven-seg hero treatment;
  every numeric readout mono + `tabular-nums`.

## The floors that survive maximalism (non-negotiable)

Maximalism raises intensity, never lowers these:

1. Critical readouts ≥ WCAG AA 4.5:1 against the *composited* background —
   digits stay crisp, glow is a halo behind them, never blur.
2. Every animation still names its motivation class in one sentence —
   decoration loops are still banned, and the ambient density budget
   (~4 live instruments per screen, counted per §6) still holds. More
   motion means more *motivated* motion.
3. NO glass and no plastic: zero `backdrop-filter`, zero translucent panel
   fills, zero bevels/emboss/noise. `transform`/`opacity` animation only;
   textures stay CSS gradients.
4. `prefers-reduced-motion: reduce` fully honored — the maxed-out deck must
   degrade to a static composition that still looks intentional.
5. Tokens only — a maximalist pass that scatters hex literals is a failed
   pass. Extend the token set for new glows/stripes/ghost alphas.

## Step N — Prove it

Capture AFTER screenshots, run the design language's §14 review gate, and
present before/after pairs with a one-line note per screen on what was
escalated. If any gate check fails, fix before presenting.

**Done when:** every touched screen passes the §14 gate and the before/after
pairs are delivered.
