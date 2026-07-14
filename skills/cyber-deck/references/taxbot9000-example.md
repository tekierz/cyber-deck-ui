# Worked example: TaxBot9000

This is the cyber-deck language bound to one real application — TaxBot9000,
a local-first personal-finance hub (Tauri 2 + React + Tailwind v4 +
shadcn/ui). It shows what the general rules look like once a project pins
them to its own domain (money semantics), token system (`src/globals.css`),
utility contracts (`.font-money`), and event sources (Rust-core sync
progress over `tauri::ipc::Channel`). Use it as a template for writing your
own project-level binding of the skill.

---

# TaxBot9000 Design Language — "Command Deck"

This skill is the binding design direction for all TaxBot9000 UI. It was set
explicitly by the user across several mock iterations. Do not soften it back
toward a generic SaaS dashboard, and do not re-derive the direction from the
committed code — the warm "retro-robot" theme currently in `src/globals.css`
is the OLD direction and this one **replaces** it (see §9).

## 1. The aesthetic in one paragraph

Cyberpunk · retro-future · CRT · Neon Genesis Evangelion · neo-brutalist ·
organic. The app is an **instrument panel / command deck for personal
finance** — a "hacker dynamic infographic," dense with live telemetry, not a
card-grid SaaS dashboard. Clinical machine interface (terse uppercase labels,
mono readouts, warning stripes) in tension with organic, asymmetric
composition. Every element looks like it monitors something real, because it
does: accounts, transactions, sync state, cash flow.

Litmus test: screenshot any screen. If it could be Stripe, Linear, or a
Tailwind template with different colors, it fails.

## 2. Layered translucency (core to the vibe)

Layered translucent/transparent surfaces are a primary directive, not garnish.

- **Transparency is information-bearing.** Opacity encodes depth = hierarchy:
  the further from the user's current focus, the more the layer dissolves
  into the background. Foreground instrument ≈ high-opacity surface; context
  panels semi-transparent; ambient telemetry nearly transparent.
- Layers should visibly overlap — a chart bleeding under a readout panel, a
  status strip crossing two zones — so the depth stack reads as one machine.
- Use `background: color-mix(...)` / alpha tokens + subtle `backdrop-filter:
  blur()` (small radii; blur is expensive — see §6 performance).
- **Hard floor (non-negotiable): money digits and any critical readout must
  meet WCAG AA (4.5:1) against whatever actually renders behind them.** If a
  translucent panel can scroll over a bright chart, the digits get a local
  opaque/near-opaque backing plate. Never trade legibility of numbers for
  vibe. When in doubt, test contrast against the *composited* background,
  not the token value.

## 3. Anti-bento composition (explicit user rejection)

The user rejected "clean rectangular bento-box style UI." Compositions must
feel organic and original. If a screen collapses to uniform rounded
rectangles in a symmetric grid, redo it.

Concrete techniques — use several per screen:

- **Clipped/angled silhouettes**: `clip-path: polygon(...)` corner cuts,
  chamfers, notches; angled leading edges on panels and section headers.
- **Off-axis alignment**: headers, labels, or entire panels nudged off the
  shared grid; one or two elements deliberately rotated ±0.5–2°.
- **Irregular column rhythm**: 5/12 + 4/12 + 3/12 with different vertical
  starts, not 3×equal. Rows that don't line up across columns.
- **Interlocking shapes**: panels that key into each other (a notch in one
  filled by its neighbor); shared edges at non-90° angles.
- **Container breaks**: a big number, sparkline, or robot glyph that
  overflows its panel bounds; rule lines that run past their section.
- **Annotation-style callouts**: data labeled with leader lines / ticks like
  a schematic or fighter-HUD annotation, instead of caption-under-card.
- **Organic counterweights**: at least one non-rectilinear element per major
  screen (arc gauge, waveform, contour/blob mask, radial layout).

Rectangles are allowed — the *composition* of identical rectangles is what's
banned. Asymmetry must still be motivated by hierarchy: the most important
readout gets the dominant, irregular position.

## 4. Motion: lots of it, all of it motivated

The user wants heavy motion and background activity — but **every animation
must have a purpose**. No idle decoration loops that mean nothing.

Legit motivations:
- **State change**: sync starting/finishing, account status flips, alert
  raised/cleared.
- **Data arriving**: new transactions streaming into the ledger, numbers
  counting to their new value, chart segments drawing in.
- **Activity indication**: scan/sweep effects *only while* a sync or
  computation is actually running; progress ticks bound to real progress
  (`tauri::ipc::Channel` events).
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
  destructive-action zones, and sync-error states. Sparingly — stripes mean
  something is wrong or dangerous.
- **Angular HUD frames**: thin-stroke brackets, corner ticks, and chamfered
  frames around instruments instead of soft cards.
- **Terse uppercase system labels**: `SYNC://PLAID`, `NET FLOW`, `LEDGER
  FIELD — NOMINAL`-style status lines. Short, tracked-out, machine-voiced.
  Label chrome in system-speak; keep actual data human-readable.
- **MAGI-style status readouts**: subsystem status blocks (per-account, per
  Plaid item) with state words — NOMINAL / SYNCING / STALE / ERROR — and a
  visible decision/vote feel for aggregate health.
- **Orange/red alert language**: EVA orange for warnings and emphasis, red
  reserved for genuine errors/destructive. An "EMERGENCY"-grade treatment
  exists but is reserved for real failure states (sync dead, auth revoked).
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
  over body text or money digits; glow on digits must not blur them.
- **Performance rules (Tauri webview on a laptop, not a render farm):**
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

Dark, near-black blue base — the committed light/dark warm-paper theme is
superseded (§9).

- **Base**: background ≈ `#0D0E15` (deep blue-black); raise surfaces with
  alpha/lightness steps of the same hue family, not gray.
- **Charts — validated categorical palette** (contrast-checked on `#0D0E15`;
  do not substitute without re-validating via the dataviz skill):
  `#C96A15` (orange) · `#2492BC` (cyan-blue) · `#D14FA6` (magenta) ·
  `#4EAD28` (green) · `#9B78E8` (violet).
- **Money semantics**: distinct `--money-in` (green family) and
  `--money-out` (red family) tokens, kept apart from both brand and alert
  hues. Keep the existing convention: transfers are neither.
- **EVA orange** is the alert/emphasis accent — status lines, warnings,
  active-scan indicators. It is an accent, never a body/surface color.
- Red = errors and destructive only. Don't let money-out red and error red
  be the same token even if the hues are close.
- All colors live as tokens (§9). No hex literals in components.

## 8. Typography

Three-voice system:

- **Display/HUD**: condensed or wide-tracked display face for headings and
  system labels — uppercase, letter-spaced, machine-voiced.
- **Data/money**: monospace with `tabular-nums` for ALL money and numeric
  readouts. The repo contract is `.font-money` (mono + `tnum`) — keep it and
  apply it to every rendered amount, no exceptions.
- **Body**: a workhorse sans for prose, forms, settings.

Uppercase+tracking is for short labels only — never long text. Numeric
tables and readouts align on tabular digits so columns don't shimmer when
values update.

## 9. Codebase integration (binding, from CLAUDE.md)

- **Everything through tokens**: all colors, glows, stripe patterns, alpha
  steps, and radii go through the CSS-variable system in `src/globals.css`.
  Extend the token set; never inline one-off colors or effects in
  components.
- **This direction REPLACES the committed warm "retro-robot" theme** in
  `src/globals.css` for the re-skin. Rewrite the token *values* (and add new
  tokens: `--money-in/out` stays; add alert/stripe/glow/layer-alpha tokens);
  keep every shadcn variable *name* so the component library keeps working.
  Do not layer the new theme on top of the old one or ship both.
- Stack: Tailwind v4 + shadcn/ui (radix). Restyle shadcn components via
  tokens and wrapper classes; avoid forking component internals.
- Money is integer cents from the core; formatting happens at render with
  `.font-money`.
- Sync progress/motion hooks bind to real `Channel` events from the Rust
  core — never simulate activity the core isn't reporting.

## 10. Do / Don't

**Do**
- Overlap translucent layers so depth encodes hierarchy.
- Cut corners literally: chamfers, notches, angled edges via `clip-path`.
- Label chrome in terse uppercase system-speak; keep data human-readable.
- Bind every animation to a real state, event, or user action.
- Use warning stripes and EVA orange only when something warrants attention.
- Put one organic/non-rectilinear element on every major screen.
- Check money digits' contrast against the composited background.

**Don't**
- Uniform rounded-rect cards in a symmetric grid (the banned bento).
- Idle animation loops with no meaning; fake activity indicators.
- Chromatic aberration/scanlines over body text or digits.
- Hex literals or one-off styles in components — tokens only.
- Same red for money-out and errors; brand hue for cash-flow semantics.
- Blur-heavy effects that make a laptop fan spin (animated filters, many
  large backdrop-filters).

## 11. Review gate — run before shipping any UI

1. **Motion audit**: name the motivation of every animation in one sentence.
   Unmotivated → cut.
2. **Bento check**: squint at the screen. Plain rectangle grid that could be
   any SaaS app → recompose per §3.
3. **Contrast check**: money digits and critical readouts AA (4.5:1) on
   their *actual rendered* background, including over translucent layers.
4. **Reduced-motion pass**: with `prefers-reduced-motion: reduce`, the app
   is fully usable and still looks designed.
5. **Token audit**: grep the diff for hex/oklch literals in components —
   should be zero; everything routes through `globals.css` tokens.
6. **Identity test**: does the screen read as a finance command deck — could
   you tell what the machine is monitoring with the text blurred out?
