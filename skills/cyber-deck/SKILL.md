---
name: cyber-deck
description: Cyber-deck design language (cyberpunk / retro-future / CRT / EVA command deck) — load BEFORE any UI, mock, styling, theming, or component work in a project that has adopted this aesthetic.
---

# Cyber-Deck Design Language

This skill defines a complete visual design language for building software
that looks and feels like an **instrument panel**, not a SaaS dashboard.
Apply it when a project has adopted this direction. Do not soften it back
toward generic card-grid UI — the rules below exist precisely to prevent
that drift.

For a worked example of binding this language to one real application, see
`references/taxbot9000-example.md`.

A machine-readable companion — the **style pack** — ships at
`${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/` (`pack.json` catalog,
`style-pack.css` token-driven implementations, `gallery.html` visual
specimen sheet). When building UI in this language, pull pack-item CSS as a
starting point instead of re-deriving these treatments from prose.

## 1. The aesthetic in one paragraph

Cyberpunk · retro-future · CRT · Neon Genesis Evangelion · neo-brutalist ·
organic. The app is a **command deck** — a "hacker dynamic infographic,"
dense with live telemetry. Clinical machine interface (terse uppercase
labels, mono readouts, warning stripes) in tension with organic, asymmetric
composition. Every element looks like it monitors something real, because
it does: whatever the application's actual domain data is.

Litmus test: screenshot any screen. If it could be Stripe, Linear, or a
Tailwind template with different colors, it fails.

## 2. Layered translucency (core to the vibe)

Layered translucent/transparent surfaces are a primary directive, not
garnish.

- **Transparency is information-bearing.** Opacity encodes depth =
  hierarchy: the further from the user's current focus, the more the layer
  dissolves into the background. Foreground instrument ≈ high-opacity
  surface; context panels semi-transparent; ambient telemetry nearly
  transparent.
- Layers should visibly overlap — a chart bleeding under a readout panel, a
  status strip crossing two zones — so the depth stack reads as one machine.
- Use `background: color-mix(...)` / alpha tokens + subtle `backdrop-filter:
  blur()` (small radii; blur is expensive — see §6 performance).
- **Hard floor (non-negotiable): critical data readouts (numbers, statuses,
  anything the user acts on) must meet WCAG AA (4.5:1) against whatever
  actually renders behind them.** If a translucent panel can scroll over a
  bright chart, the readout gets a local opaque/near-opaque backing plate.
  Never trade legibility of data for vibe. When in doubt, test contrast
  against the *composited* background, not the token value.

## 3. Anti-bento composition

Uniform rounded rectangles in a symmetric grid — the "bento box" — are
banned. Compositions must feel organic and original. If a screen collapses
to identical cards in a grid, redo it.

Concrete techniques — use several per screen:

- **Clipped/angled silhouettes**: `clip-path: polygon(...)` corner cuts,
  chamfers, notches; angled leading edges on panels and section headers.
- **Off-axis alignment**: headers, labels, or entire panels nudged off the
  shared grid; one or two elements deliberately rotated ±0.5–2°.
- **Irregular column rhythm**: 5/12 + 4/12 + 3/12 with different vertical
  starts, not 3×equal. Rows that don't line up across columns.
- **Interlocking shapes**: panels that key into each other (a notch in one
  filled by its neighbor); shared edges at non-90° angles.
- **Container breaks**: a big number, sparkline, or glyph that overflows its
  panel bounds; rule lines that run past their section.
- **Annotation-style callouts**: data labeled with leader lines / ticks like
  a schematic or fighter-HUD annotation, instead of caption-under-card.
- **Organic counterweights**: at least one non-rectilinear element per major
  screen (arc gauge, waveform, contour/blob mask, radial layout).

Rectangles are allowed — the *composition* of identical rectangles is what's
banned. Asymmetry must still be motivated by hierarchy: the most important
readout gets the dominant, irregular position.

## 4. Motion: lots of it, all of it motivated

Heavy motion and background activity are part of the language — but **every
animation must have a purpose**. No idle decoration loops that mean nothing.

Legit motivations:
- **State change**: a job starting/finishing, a status flip, an alert
  raised/cleared.
- **Data arriving**: new records streaming into a list, numbers counting to
  their new value, chart segments drawing in.
- **Activity indication**: scan/sweep effects *only while* real work is
  actually running; progress ticks bound to real progress events from the
  application.
- **Attention direction**: a single pulse to pull the eye to a changed value
  or a required action — then stop.
- **Spatial continuity**: panel transitions that preserve where things live.

Background layers (grid, scanlines, telemetry tick marks, coordinate rules)
sell the effect but must sit **far below content contrast** — think ≤ 5–8%
alpha — and their motion, if any, must be tied to a real signal (e.g. tick
column advances on data refresh, not on a `setInterval` for looks).

If you can't name the motivation in one sentence, cut the animation.

## 5. NGE / EVA vocabulary — what to borrow

- **Warning-stripe motifs**: diagonal hazard striping on alert borders,
  destructive-action zones, and error states. Sparingly — stripes mean
  something is wrong or dangerous.
- **Angular HUD frames**: thin-stroke brackets, corner ticks, and chamfered
  frames around instruments instead of soft cards.
- **Terse uppercase system labels**: `SYNC://REMOTE`, `NET FLOW`, `LEDGER
  FIELD — NOMINAL`-style status lines. Short, tracked-out, machine-voiced.
  Label chrome in system-speak; keep actual data human-readable.
- **MAGI-style status readouts**: subsystem status blocks (per connection,
  per service, per pipeline) with state words — NOMINAL / SYNCING / STALE /
  ERROR — and a visible decision/vote feel for aggregate health.
- **Orange/red alert language**: EVA orange for warnings and emphasis, red
  reserved for genuine errors/destructive. An "EMERGENCY"-grade treatment
  exists but is reserved for real failure states.
- **Clinical vs organic tension**: precise instrument chrome laid over
  organic shapes (waveforms, contour fields, irregular silhouettes) — the
  EVA "biology under armor" feel.

Borrow the vocabulary, not literal assets — no NERV logos or trademarked
marks.

## 6. CRT / retro-future texture — sparingly

- Scanline overlay, phosphor-glow on key readouts (`text-shadow` /
  `drop-shadow` in the accent hue), faint vignette, and *very* subtle
  chromatic offset on display-type headings only.
- **Never at the cost of legibility**: no chromatic aberration or scanlines
  over body text or data readouts; glow on digits must not blur them.
- **Performance rules (assume a laptop webview, not a render farm):**
  - Animate only `transform` and `opacity`. No animated `filter`,
    `box-shadow`, `background-position` loops on large areas.
  - Static textures (scanlines, grids) as CSS gradients or one tiled asset,
    not per-frame JS.
  - Cap simultaneous `backdrop-filter` surfaces (~3–4 per screen, small
    blur radii).
- **`prefers-reduced-motion: reduce` is mandatory**: all ambient/looping
  effects off, transitions collapse to fades or instant; the app must remain
  fully usable and still look intentional (the static composition carries
  the identity).

## 7. Color

- **Base**: a dark, near-black ground — `#0D0E15` (deep blue-black) is a
  known-good starting point. Raise surfaces with alpha/lightness steps of
  the same hue family, not gray.
- **Charts — categorical palette** validated for contrast on `#0D0E15`:
  `#C96A15` (orange) · `#2492BC` (cyan-blue) · `#D14FA6` (magenta) ·
  `#4EAD28` (green) · `#9B78E8` (violet). If your base differs, re-validate
  contrast before adopting it.
- **Semantic hues** (e.g. positive/negative, in/out) get their own tokens,
  kept apart from both brand and alert hues so meaning never blurs.
- **EVA orange** is the alert/emphasis accent — status lines, warnings,
  active-scan indicators. It is an accent, never a body/surface color.
- Red = errors and destructive only. Don't let a negative-value red and
  error red be the same token even if the hues are close.
- All colors live as design tokens. No hex literals in components.

## 8. Typography

Three-voice system:

- **Display/HUD**: condensed or wide-tracked display face for headings and
  system labels — uppercase, letter-spaced, machine-voiced.
- **Data**: monospace with `tabular-nums` for ALL numeric readouts (money,
  metrics, counts). Give it a dedicated utility class and apply it to every
  rendered value, no exceptions — columns must not shimmer when values
  update.
- **Body**: a workhorse sans for prose, forms, settings.

Uppercase+tracking is for short labels only — never long text.

## 9. Integration rules

- **Everything through tokens**: all colors, glows, stripe patterns, alpha
  steps, and radii go through the project's design-token system (CSS
  variables or equivalent). Extend the token set; never inline one-off
  colors or effects in components.
- If the project uses a component library (shadcn/ui, radix, etc.), restyle
  it via tokens and wrapper classes; avoid forking component internals.
- Motion hooks bind to real application events — never simulate activity
  the backend isn't reporting.
- Adopting this language in a project with an existing theme means
  **replacing** the old token values, not layering on top of them. Keep the
  library's variable *names* so components keep working; rewrite the
  *values*.

## 10. Do / Don't

**Do**
- Overlap translucent layers so depth encodes hierarchy.
- Cut corners literally: chamfers, notches, angled edges via `clip-path`.
- Label chrome in terse uppercase system-speak; keep data human-readable.
- Bind every animation to a real state, event, or user action.
- Use warning stripes and EVA orange only when something warrants attention.
- Put one organic/non-rectilinear element on every major screen.
- Check critical readouts' contrast against the composited background.

**Don't**
- Uniform rounded-rect cards in a symmetric grid (the banned bento).
- Idle animation loops with no meaning; fake activity indicators.
- Chromatic aberration/scanlines over body text or data readouts.
- Hex literals or one-off styles in components — tokens only.
- Same red for negative values and errors; brand hue for semantic meaning.
- Blur-heavy effects that make a laptop fan spin (animated filters, many
  large backdrop-filters).

## 11. Review gate — run before shipping any UI

1. **Motion audit**: name the motivation of every animation in one sentence.
   Unmotivated → cut.
2. **Bento check**: squint at the screen. Plain rectangle grid that could be
   any SaaS app → recompose per §3.
3. **Contrast check**: critical readouts AA (4.5:1) on their *actual
   rendered* background, including over translucent layers.
4. **Reduced-motion pass**: with `prefers-reduced-motion: reduce`, the app
   is fully usable and still looks designed.
5. **Token audit**: grep the diff for hex/oklch literals in components —
   should be zero; everything routes through the token system.
6. **Identity test**: does the screen read as a command deck — could you
   tell what the machine is monitoring with the text blurred out?
