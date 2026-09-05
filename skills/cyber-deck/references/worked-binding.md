# Worked binding: "MAGI DECK"

The complete, concrete binding of the cyber-deck language — every hue,
alpha step, instrument recipe, and motion period needed to recreate the
look. The language originated in a personal-finance app (TaxBot9000, a
Tauri 2 + React + Tailwind v4 + shadcn/ui desktop app) and this binding
was distilled from it, but it stands alone: every instrument named below
ships in this plugin's style pack, and `../../../demo/index.html` (the
OVERVIEW view) is the running reference. Use this document two ways:
copy the values to reproduce the look exactly, or use it as the template
for writing your own project-level binding.

Two details are deliberately project-specific and NOT part of the generic
language: the hue binding (purple/cyan/red/green/amber triad) and the
domain semantics (money-in/out). Your project chooses its own.

---

# "MAGI DECK" (v3, approved binding)

## 1. The aesthetic in one paragraph

Cyberpunk · retro-future · CRT · Neon Genesis Evangelion · neo-brutalist ·
organic. The app is an **instrument panel / command deck for personal
finance** — a "hacker dynamic infographic," dense with live telemetry, not
a card-grid SaaS dashboard. Clinical machine interface in tension with
organic, asymmetric composition. Every element monitors something real:
accounts, transactions, sync state, cash flow.

## 2. Depth without glass (the approved execution)

The glass/backdrop-blur execution was **explicitly rejected** ("janky").
The approved execution is the anime **screen graphic**: a flat near-black
ground on which information is drawn in glowing phosphor strokes.

- Flat strata, not glass panels: no `backdrop-filter`, no translucent card
  backgrounds. Depth = overlap of drawn elements (annotation boxes over
  canvas telemetry, nested contour envelopes, rule lines crossing zones,
  glow halos).
- Transparency carries information on marks, not surfaces: pending ledger
  rows dimmed (unsettled); older months at lower opacity; grids ≤ 8%.
- Money digits meet WCAG AA against the composited background; glow is a
  zero-offset halo behind crisp glyphs, never blur.

## 3. The voice binding (re-cored 2026-07-14)

Ground `#04040A` (near-black, cool blue bias). Semantic voice tokens
(the source app kept them in its global stylesheet):

- **Purple `#B18CFF` = system voice** (`--voice`, hi `#D0B5FF`, dim
  `#4A3D7A`, + ghost/rule/hairline/hover alpha steps): labels,
  annotation-box titles and frames, section rules, tags, boot log,
  structure strokes. Chrome — never what you click.
- **Cyan `#39D7FF` = display AND interactive voice** (`--info-cyan`,
  hi/dim/hover/ghost): hero seven-seg digits, band titles, masthead,
  plus everything operable — tabs, buttons, links, chips, focus ring,
  selection.
- **Neon red `#FF2B2B`** = alarms, hazard stripes, destructive.
- **Status green `#4DFF7C`** = OPERATING/OK.
- **Amber `#FFB000` = demoted warm accent** (`--accent-amber*`): masthead
  clock, warn LEDs, busy/sync state words. If amber frames panels or
  colors labels, it has escaped its role.
- **Money semantics**: `--money-in #56D168` / `--money-out #FF5C49`,
  distinct from alarm red and status green. Transfers are neither.
- Charts: the validated 5-hue categorical palette (`#C96A15 #2492BC
  #D14FA6 #4EAD28 #9B78E8`).

## 4. The instrument vocabulary (shipped instruments)

The component set that defines the materials (style-pack item ids in
parentheses; CSS/JS in `core/assets/style-pack/`):

- **Seven-seg displays** (`seven-seg-hero`, rendered by `sevenseg.js`): SVG segment polygons, ALL
  seven always drawn — lit segs in cyan, off-segs ghosted at 8% alpha
  (`--segment-off-*`), glow via `drop-shadow` tokens. Hero magnitudes and
  the clock only.
- **Annotation box / abox** (`annotation-box`): 1px purple frame,
  near-opaque `--voice-surface` (rgba(5,4,12,.82)), inset+outset
  `--glow-voice-box`, condensed caps title, mono kv rows. Also the
  material for modals, toasts, and the Sidekick palette.
- **Band headers** (`band-header`): mono tracked index tag +
  condensed cyan title over a 2px `--voice-dim` rule.
- **Status manifest with dotted leaders** (`dotted-leader`): flex spacer with dotted bottom
  border nudged to the baseline (`translateY(-3px)`), rows ticked by a
  poll-cascade cycle.
- **Block burn meters** (`block-meter`): rows of ghost blocks
  (`--voice-ghost`) lit via `::after` width in chart hues + 7px bloom.
  1 block = $70.
- **Flow equalizer** VU towers (`eq-tower`): stacked ghost segments filled bottom-up,
  stripe-gradient chassis, staggered breathing + a rising white energy
  band (`deck-eq-rise`, 4.2s). Income up / burn down, 1 segment = $500.
- **Hazard/EMERGENCY plate** (`hazard-plate`): top/bottom stripe
  pseudo-bars (`--hazard-stripe-red`, crawling only in the live red alarm
  state), `--alarm-surface` body, 56px condensed word blinking
  `steps(2)`. Conditional UI — real failures only (sync dead, auth
  revoked). Green resolved variant is static.
- **Status LEDs** (`status-led`): 7px round `currentColor` dot, 2.4s
  opacity pulse (1.7s warn), paired with state words NOMINAL / SYNCING /
  STALE / ERROR (`.st-ok/.st-busy/.st-err` blink classes).
- **MAGI watchdog tribunal** (`magi-node` + `magi-cluster` + `wire-pulse`):
  chamfered hex node plates (`clip-path` octagon), dashed SVG wires with
  animated dashoffset flow + a bright packet traveling on a 5s
  deliberation cycle, node ack flashes, red flag state.
- **Sensor feed** (`sensor-field`, driven by `sensor-field.js`): canvas contour field —
  nested income/burn envelopes over a phosphor grid, low-amplitude
  ambient wobble, 30fps rAF that pauses when hidden, hover crosshair.
- **Boot self-test** (`boot-sequence`): per-char typed POST log +
  degauss white-line flash (`scale(1,1)→scale(1,90)` wipe).

## 5. Interactive controls (shipped recipes)

- Buttons: mono caps, transparent, 1px border — primary cyan / dim
  `--cyan-dim` / destructive `--alarm-red` with `--alarm-surface` hover
  fill; disabled recolors to dim at opacity 1.
- Inputs: ground fill, `--cyan-dim` border, cyan caret + focus outline;
  ALL-CAPS imperative placeholders; search box with a diamond LED that
  lights on `:focus-within`.
- Chips/tabs: inversion — on = cyan fill + black ink + `--glow-active-tab`.
- Modal = abox over a plain `rgba(0,0,0,.72)` scrim (no blur); hazard
  variant for destructive. Toast = abox, bottom-right, `role="status"`.
- Ledger table: purple mono caps headers, hairline rules, cyan hover
  wash, latched rows carry an inset 3px red spine + the sticky
  hazard-striped latch bar (`ESC RELEASES`).
- Focus: global `:focus-visible` 2px cyan square ring; `::selection`
  cyan/black.
- Loading is voice-narrated (`QUERYING CORE CURSOR...`, `.st-busy`
  blink, `cursor: progress`); empty states are a giant green `STANDBY`
  in condensed caps + a small abox.

## 6. Motion binding

Motivated-motion core plus the two sanctioned ambient classes:

- **Ambient instrument motion** (sanctioned amendment): sensor-trace
  wobble, equalizer segment flicker, LED pulses, orb rotation —
  instrument surfaces only, low amplitude, ≥ 1.5s periods, ≤ ~4 live
  instruments per screen (a twelve-tower equalizer counts as one).
- **Choreographed cycles**: watchdog tribunal deliberation (wire pulse →
  node acks), local-core poll cascade, sensor sweeps — one story per
  cycle, ≥ 4s, never on controls or tables.
- All motion binds to real events (`tauri::ipc::Channel` progress, sync
  state) and collapses under `prefers-reduced-motion`.

## 7. Codebase integration (how the source app wired it)

- All tokens in one global stylesheet; shadcn variable names kept, values
  rewritten; Tailwind v4 + radix restyled via wrappers.
- Money is integer cents; formatting at render with `.font-money`
  (mono + `tnum`), applied to every rendered amount.
- Typography: Saira Condensed (display) + JetBrains Mono (data), bundled
  via fontsource — a project choice; the generic language only requires
  the three voices.
- Reference implementation in this plugin: `demo/index.html` (OVERVIEW
  view) plus the style pack — both carry the current cyan/purple binding.

## 8. Review gate

The generic §14 gate applies, with the domain pinned: money digits AA on
composited background; money-out red ≠ error red; every animation naming
a real ledger/sync motivation; the identity test reads "finance command
deck."
