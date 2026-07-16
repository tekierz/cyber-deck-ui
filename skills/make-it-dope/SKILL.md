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
`${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/pack.json` — the pack's 14
items are your ammunition; `style-pack.css` has the starting-point CSS.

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

- **§2 Layering** — at least 3 visible depth planes per screen (focus
  instrument / context panels / ambient telemetry), with real overlaps: a
  chart bleeding under a readout, a status strip crossing two zones.
  Opacity steps encode which plane is which.
- **§3 Anti-bento** — a minimum of 4 of the 7 techniques per major screen:
  chamfers/notches, off-axis elements (one rotated ±0.5–2°), irregular
  column rhythm, interlocking panels, container breaks, leader-line
  callouts, one organic counterweight.
- **§4 Motion** — a motion hook for EVERY event on your Step-0 list: count-
  up on value change, stream-in on new rows, scan sweep *while* work runs,
  a single attention pulse on alerts. Nothing on the list unanimated;
  nothing animated that isn't on the list.
- **§5 EVA vocabulary** — all chrome labels in system-speak
  (`SYNC://REMOTE`, `LEDGER FIELD — NOMINAL`); MAGI-style status blocks for
  every subsystem the app actually has; HUD corner brackets and angular
  frames replace soft cards; warning stripes armed on genuine
  alert/destructive surfaces.
- **§6 Texture** — scanline overlay, faint vignette, phosphor glow on every
  hero readout, subtle chromatic offset on display headings only.
- **§7–8 Heroes** — the most important number on each screen gets the
  seven-seg hero treatment with glow; every numeric readout is mono +
  `tabular-nums`.

## The floors that survive maximalism (non-negotiable)

Maximalism raises intensity, never lowers these:

1. Critical readouts ≥ WCAG AA 4.5:1 against the *composited* background —
   add backing plates where layers stack.
2. Every animation still names its motivation in one sentence (from the
   Step-0 event list) — decoration loops are still banned.
3. `transform`/`opacity` animation only; static textures as gradients;
   backdrop-filter capped (~3–4 surfaces, small radii).
4. `prefers-reduced-motion: reduce` fully honored — the maxed-out deck must
   degrade to a static composition that still looks intentional.
5. Tokens only — a maximalist pass that scatters hex literals is a failed
   pass. Extend the token set for new glows/stripes/alphas.

## Step N — Prove it

Capture AFTER screenshots, run the design language's §11 review gate, and
present before/after pairs with a one-line note per screen on what was
escalated. If any gate check fails, fix before presenting.

**Done when:** every touched screen passes the §11 gate and the before/after
pairs are delivered.
