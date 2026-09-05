---
name: cyber-deck
description: Cyber-deck design language (cyberpunk / retro-future / CRT / EVA instrument panel). Load BEFORE any UI work — mocks, styling, theming, components, motion — in a project that has adopted this aesthetic. Use when a request mentions a cyber-deck, command deck, MAGI deck, HUD, phosphor glow, seven-seg readouts, or hazard stripes.
---

# Cyber-Deck Design Language

This skill defines a complete visual design language for building software
that looks and feels like a **powered-on instrument panel**, not a SaaS
dashboard. It applies to whole applications — navigation, forms, tables,
dialogs, editors — not just informational dashboards. Apply it when a
project has adopted this direction, and do not soften it back toward
generic card-grid UI.

Companions in this plugin:
- **Style pack** — `${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/`
  (`pack.json` catalog, `style-pack.css` + `motion.css` implementations,
  `sensor-field.js` + `sevenseg.js` canvas/SVG instrument helpers,
  `gallery.html` specimen sheet). Pull item CSS/JS as starting points
  instead of re-deriving these treatments.
- **Demo app** — `${CLAUDE_PLUGIN_ROOT}/demo/index.html`, the reference
  implementation: a full fictional application (instruments, table, forms,
  dialogs, motion lab) wearing the language end to end.
- **Worked binding** — `references/worked-binding.md`, the complete
  "MAGI DECK" binding (hues, alpha steps, instrument recipes, motion
  periods) — copy it to recreate the look, or use it as the template for
  a project's own binding.

## 1. The aesthetic in one paragraph

Cyberpunk · retro-future · CRT · Neon Genesis Evangelion · neo-brutalist ·
organic. The screen is an anime **screen graphic**: a flat near-black
ground on which information is drawn in glowing phosphor strokes — a
"hacker dynamic infographic," dense with live telemetry. Clinical machine
interface (terse uppercase labels, mono readouts, warning stripes) in
tension with organic, asymmetric composition. Every element looks like it
monitors or operates something real, because it does: whatever the
application's actual domain is.

Litmus test: screenshot any screen. If it could be Stripe, Linear, or a
Tailwind template with different colors, it fails.

## 2. The material ground — flat phosphor, not glass

The glass execution of this idea — translucent panels, `backdrop-filter`
blur, surface alpha stacks — is a **rejected direction**. Do not build it,
do not drift back to it. The approved material:

- **Flat strata on a near-black ground** (`#04040A` is the known-good
  value, cool blue bias). Panels are opaque ground-colored plates; there
  are no translucent card backgrounds and no `backdrop-filter` anywhere.
- **Depth comes from overlap of drawn elements**: annotation boxes riding
  over telemetry, nested contour envelopes, rule lines crossing zones,
  glow halos separating foreground strokes from the field.
- **Transparency carries information on marks, not surfaces**: pending
  rows render dimmed; older traces render fainter than current ones;
  unlit segments ghost at low alpha; ambient grids sit at ≤ 8% alpha.
- **Hard floor (non-negotiable): critical readouts meet WCAG AA (4.5:1)
  against whatever actually renders behind them.** Digits are never
  blurred, aberrated, or glow-soaked — glow is a zero-offset halo behind
  crisp glyphs.

## 3. Materials & skeuomorphism

Instruments mimic real hardware — honestly, with light, not with plastic.

- **The off-ghost principle (signature trick)**: everything that "lights
  up" renders over its faint unlit twin. Seven-seg digits sit on a ghost
  `888.8` at ~8% alpha; meter blocks and equalizer segments are dim ghost
  cells that fill with `currentColor` plus a small bloom; an off LED is a
  dark dot, not an absent one. The hardware is visible even when dark.
- **Glow strategy**: zero-offset halos only — `text-shadow` on text,
  `drop-shadow()` on shapes, small `box-shadow` rings on boxes, plus one
  sanctioned inset inner-glow for framed boxes. Never animated filters,
  never large blurs.
- **No bevels, no emboss, no gradients-as-lighting, no noise, no bitmap
  textures.** All texture is CSS gradients: scanlines (1px on / 2px off at
  ~8% black), radial vignette (~8% black at edges), VU stripe gradients,
  diagonal hazard stripes.
- **Chamfers and notches via `clip-path`** — machined silhouettes, angular
  plates, chevron tabs. Corner radii stay small (0–4px); softness reads as
  SaaS.
- **The hardware vocabulary** (each has a style-pack implementation):
  LED numeric displays (`seven-seg-hero`; `sevenseg.js` renders true SVG
  segments), segmented bar meters (`block-meter`), VU equalizer towers
  (`eq-tower`), pilot LEDs (`status-led`), printed-manifest dotted
  leaders (`dotted-leader`), hazard placards (`hazard-plate`), schematic
  callouts (`annotation-box`, `leader-line-callout`), chamfered node
  plates (`magi-node`), live telemetry fields (`sensor-field` +
  `sensor-field.js`), CRT power-on (`boot-sequence`).

## 4. Voice-token architecture

Color is organized as semantic **voices**, not hue names. Every project
binds its own hues to these roles (the demo/default binding: purple
chrome, cyan display, on `#04040A`):

- **System voice (chrome)** — labels, frames, rules, tags, table headers,
  structure strokes. Everything the machine says about itself. Never what
  you click.
- **Display + interactive voice** — the big moments (hero digits, section
  titles, brand) AND everything operable (buttons, tabs, links, focus
  ring, selection). One hue means "look here / touch here."
- **Alarm** — errors, destructive actions, hazard stripes. Nothing else.
- **Status-OK** — operating/healthy states and their family.
- **Warm accent** — small punctuation only (clock, warn LEDs, busy state
  words). If it starts framing panels or coloring labels, it has escaped
  its role.
- **Domain semantics** — paired hues for the app's core quantity (in/out,
  buy/sell, up/down) as their own tokens, distinct from alarm and status
  even when hues are close.
- **Active-state inversion**: an "on" control inverts — voice-hue fill,
  near-black ink, small glow. Off is a ghost outline. This inversion is
  the interaction signature of the whole language.

All voices ship as tokens with hi/dim/ghost/rule/hairline/hover alpha
steps. No hex literals in components — ever.

## 5. Anti-bento composition

Uniform rounded rectangles in a symmetric grid — the "bento box" — are
banned. Compositions must feel organic and original.

Concrete techniques — use several per screen:

- **Clipped/angled silhouettes**: `clip-path` corner cuts, chamfers,
  notches; angled leading edges on panels and section headers.
- **Off-axis alignment**: headers, labels, or entire panels nudged off the
  shared grid; one or two elements deliberately rotated ±0.5–2°.
- **Irregular column rhythm**: 5/12 + 4/12 + 3/12 with different vertical
  starts, not 3×equal.
- **Interlocking shapes**: panels that key into each other; shared edges
  at non-90° angles.
- **Container breaks**: a big number, sparkline, or glyph overflowing its
  panel bounds; rule lines running past their section.
- **Annotation-style callouts**: leader lines / ticks like a schematic or
  fighter-HUD, instead of caption-under-card.
- **Organic counterweights**: at least one non-rectilinear element per
  major screen (arc gauge, waveform, contour field, radial layout).

Rectangles are allowed — the *composition* of identical rectangles is
what's banned. Asymmetry must still be motivated by hierarchy.

**The canonical deck composition is a scrolling band flow, not a grid.**
A main screen reads as full-width bands, each opened by an indexed band
header (`SYS/02  PRESENT STATUS`), and it is allowed — expected — to
scroll. The hero band fills the first viewport: a live telemetry field
(canvas contour envelopes, `sensor-field`) with the seven-seg hero,
side readouts, and annotation boxes **floating over the field**, not
boxed beside it. Squeezing a deck into one viewport is what produces
the banned panel grid; let the machine run long and layered instead.

## 6. Motion — heavy, and every frame motivated

Lots of motion is welcome; **every animation must name its motivation in
one sentence or get cut.** The sanctioned motivation classes (the style
pack's `motion.css` tags each flourish with one):

- **State change**: job start/finish, status flips, alert raised/cleared.
- **Data arrival**: rows streaming in, numbers counting to their new
  value, chart segments drawing in.
- **Activity indication**: scan/sweep effects and blinking busy words
  *only while* real work runs; hazard-stripe crawl only while an alarm is
  active; progress bound to real progress events.
- **Attention direction**: a single pulse to a changed value — then stop.
- **Ambient instrument motion** (powered-on feel): LED pulses, trace
  wobble, equalizer breathing, a slowly rotating wireframe. Instrument
  surfaces only — never text, tables, forms, or money digits. Low
  amplitude (opacity ripples ≤ ±50% on sub-9px indicators, ≤ 8% on
  larger surfaces; drift ≤ 2–3px), slow periods (≥ 1.5s), and a
  **density budget counted in instruments, not keyframes**: a few live
  instruments per screen (> ~4 → cut the least meaningful). One
  equalizer breathing across twelve towers is ONE instrument — a
  powered deck idles at dozens of running animations while obeying the
  budget. Canvas instruments run rAF capped ~30fps, pause on
  `document.hidden`, and draw one static composed frame under
  `prefers-reduced-motion`.
- **Choreographed cycles**: informational bands may run dramatic
  long-period choreography — a deliberation pulse traveling wires, radar
  sweeps, poll cascades ticking down a manifest, node acknowledgment
  flashes. One coherent story per cycle, period ≥ 4s, instrument surfaces
  only, never on interactive controls or tables.
- **Interaction feedback**: press depress (`:active` translate 1px),
  latch snap, toggle throw. Small, instant, physical.
- **Transitions**: modal/toast entries (~140–180ms rise+fade), the
  degauss white-line wipe between major views, and the boot sequence
  (typed self-test log + degauss flash) as the app's power-on/loading
  screen.

Rules that bind all classes: animate `transform`/`opacity` only (tiny
`background-position` is tolerated on small stripe bars); ambient layers
sit far below content contrast; **`prefers-reduced-motion: reduce`
collapses every class completely** and the static composition must still
carry the identity.

## 7. NGE / EVA vocabulary — what to borrow

- **Warning-stripe motifs**: diagonal hazard striping on alert borders,
  destructive-action zones, error states. Stripes mean danger — sparingly.
  The full **hazard plate** (striped bars, alarm surface, blinking
  condensed word) is reserved for genuine failure states, and its stripes
  crawl only while the alarm is live.
- **Angular HUD frames**: thin-stroke brackets, corner ticks, chamfered
  frames around instruments instead of soft cards.
- **Terse uppercase system labels**: `SYNC://REMOTE`, `NET FLOW`,
  `LEDGER FIELD — NOMINAL`, slash-delimited headers (`STEP 1 // PARSE`).
  Label chrome in system-speak; keep actual data human-readable.
- **MAGI-style status readouts**: subsystem blocks with state words —
  NOMINAL / SYNCING / STALE / ERROR — and a visible decision/vote feel
  for aggregate health; chamfered node plates wired with traveling
  pulses for the full tribunal treatment.
- **Clinical vs organic tension**: precise instrument chrome laid over
  organic shapes (waveforms, contour fields, irregular silhouettes).

Borrow the vocabulary, not literal assets — no NERV logos or trademarked
marks.

## 8. Interactive controls — the whole app wears the language

Forms, editors, settings, palettes, and navigation are instruments too.
The recipes (widgets ship as `deck-*` style-pack items; focus & selection
ship as global rules in `style-pack.css`; loading/empty states are
conventions, not classes):

- **Buttons**: mono caps on a transparent ground with a 1px border.
  Primary = full display-hue border; secondary = dim border; destructive
  = alarm border, hover fills the alarm surface. Hover fills a low-alpha
  wash; `:active` gives a 1px press depress; disabled recolors to dim at
  full opacity (machines gray out by dimming their lamps, not by turning
  translucent).
- **Inputs**: ground-colored fill, dim border, display-hue caret and
  focus ring, ALL-CAPS imperative placeholders (`SEARCH LEDGER`). A
  search box may carry a small status LED that lights on focus. The retro
  block-caret is an available flourish for hero inputs.
- **Chips / tabs**: the inversion pattern — off is a ghost outline in
  muted voice; on/active is display-hue fill + near-black ink + glow.
- **Toggle switch**: chamfered thumb in a rectangular track; off = ghost,
  on = display fill + glow; pair with a state word (ONLINE / STANDBY).
- **Modal / dialog**: the annotation-box material (voice frame,
  near-opaque surface, inset+outset glow) centered over a plain dark
  scrim (~72% black — never blur). Short rise+fade entry; Esc and
  backdrop close; focus trapped. Destructive dialogs take the hazard
  variant (alarm frame + striped edge bars).
- **Toast**: same box material, fixed corner, slide-in, auto-dismiss;
  `role="status"`.
- **Tables**: system-voice mono caps headers over a 2px dim rule;
  hairline row rules; display-hue hover wash; selection = a "latched"
  inset alarm spine on the row plus a sticky hazard-edged **latch bar**
  holding the bulk actions (destructive controls live behind hazard
  framing, with an `ESC RELEASES` hint).
- **Focus & selection**: one global square focus ring (2px display hue,
  2px offset); `::selection` inverts to display hue + black ink.
- **Scrollbars**: thin, ground track, dim thumb, display hue on hover.
- **Loading & empty states are voice-narrated, not skeletal**: blinking
  busy words (`QUERYING CORE…`), `cursor: progress`, counts arriving
  with a count-up — not shimmer placeholders. Empty surfaces show a
  giant dim state word (`STANDBY`) with a small annotation box. The boot
  sequence is the sanctioned "loading screen" for app start.

## 9. CRT texture — sparingly

Scanline overlay and vignette (static gradients, ≤ 8% black), phosphor
glow on key readouts, and *very* subtle chromatic offset on display-type
headings only. Never over body text or data digits. Performance rules:
static textures as gradients or one tiled asset; no animated `filter` /
`box-shadow` / large `background-position` loops; assume a laptop
webview, not a render farm.

## 10. Color

- **Ground**: near-black with a cool bias — `#04040A` known-good. Raise
  nothing above it with gray fills; structure is drawn with strokes.
- **Voices** per §4, bound per project. Demo binding: voice purple
  `#B18CFF`, display cyan `#39D7FF`, alarm `#FF2B2B`, ok `#4DFF7C`,
  amber accent `#FFB000`.
- **Charts — categorical palette** validated for contrast on the dark
  ground: `#C96A15` · `#2492BC` · `#D14FA6` · `#4EAD28` · `#9B78E8`.
  Re-validate before substituting.
- Alarm red and semantic-negative red stay separate tokens even when the
  hues are close. All colors live as tokens; zero hex in components.

## 11. Typography

Three voices plus one instrument:

- **Display/HUD**: condensed industrial caps (or a wide-tracked system
  stack) for masts, plates, band titles — uppercase, letter-spaced,
  machine-voiced. This voice alone may wear the chromatic-offset accent.
- **Data**: monospace with `tabular-nums` for ALL numeric readouts, via a
  dedicated utility class applied to every rendered value — columns must
  not shimmer on update.
- **Body**: a workhorse sans for prose, forms, settings.
- **Seven-segment digits** (with off-segment ghosts, §3) for hero
  magnitudes only — the net position, the big counter, the clock. Never
  for table cells or body numbers.

Uppercase+tracking is for short labels only — never long text.

## 12. Integration rules

- **Everything through tokens** — colors, glows, stripes, ghost alphas,
  radii — via the project's CSS-variable system. Extend the token set;
  never inline one-offs.
- Component libraries (shadcn/radix/etc.) are restyled via tokens and
  wrapper classes; don't fork internals. Keep library variable *names*,
  rewrite the *values* — and remove the old theme rather than layering.
- Motion hooks bind to real application events — never simulate activity
  the backend isn't reporting.
- Native controls are acceptable seams: `accent-color` for checkboxes,
  `caret-color` for carets, styled `<select>` — skin the seam, don't
  rebuild the widget unless the design demands it.

## 13. Do / Don't

**Do**
- Draw depth with overlapping strokes, callouts, and glow on a flat
  near-black ground; dim marks to encode age/settlement/pending.
- Render the unlit hardware: off-segments, ghost blocks, dark LEDs.
- Cut corners literally: chamfers, notches, angled edges via clip-path.
- Invert active states: voice fill, black ink, small glow.
- Bind every animation to a motivation class; budget ambient loops.
- Narrate loading in the machine's voice; boot, don't skeleton.
- Check readouts' contrast against the composited background.

**Don't**
- Glass: `backdrop-filter`, translucent panel stacks, frosted scrims.
- Bevels, embossing, lighting gradients, noise textures.
- Uniform card grids (the banned bento); soft radii everywhere.
- Idle decoration loops; fake activity; stripes that crawl with no alarm.
- Chromatic aberration/scanlines over body text or digits.
- Hex literals in components; warm accent framing panels; one red doing
  both errors and semantic-negative.

## 14. Review gate — run before shipping any UI

1. **Motion audit**: name each animation's motivation class in one
   sentence; check the ambient density budget. Unmotivated → cut.
2. **Materials check**: any `backdrop-filter`, translucent panel fill,
   bevel/emboss, or lit-element-without-ghost is drift → fix. Textures
   are gradients only.
3. **Bento check**: squint — a plain rectangle grid that could be any
   SaaS app fails; recompose per §5.
4. **Contrast check**: critical readouts AA (4.5:1) on their actual
   rendered background.
5. **Reduced-motion pass**: fully usable, still looks designed, every
   motion class collapsed.
6. **Token audit**: zero hex/oklch literals in components.
7. **Identity test**: with the text blurred, can you still tell what the
   machine monitors and where you'd touch it?
