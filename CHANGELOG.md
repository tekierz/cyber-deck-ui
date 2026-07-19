# Changelog

## 2.0.0 — 2026-07-19

**Direction re-base + ambient fidelity (breaking).** The language is
generalized from the approved v3 "MAGI DECK" execution of its source
application; the earlier glass/translucency execution is retired.

### The powered-on signature (ambient round)

- **Instrument helpers** (`core/assets/style-pack/`): `sensor-field.js` —
  the live canvas contour field (nested channel envelopes, sine wobble,
  30fps, pauses when hidden, static frame under reduced motion) — and
  `sevenseg.js` — true SVG seven-segment digits with off-segment ghosts,
  tones, and glow. Pack grows to 36 items (`sensor-field`,
  `magi-cluster`); `motion.css` gains `cd-eq-flicker`, `cd-lattice-drift`,
  `cd-node-flash`; `annotation-box` gains the alarm finding-card variant.
- **Demo rebuilt as the canonical band flow**: a scrolling OVERVIEW —
  live telemetry hero band with SVG seven-seg readouts floating over the
  canvas, breathing VU equalizer + channel-burn band, watchdog tribunal
  with deliberation choreography, rotating wireframe local-core orb +
  polling manifest — idling at ~57 ambient animations plus two canvas
  loops, matching the source deck's density. Motion Lab grows to 17
  stages. Masthead gains framed numbered tabs and a seven-seg clock.
- **Skill**: the band-flow composition is now written into the language
  (scrolling bands with instruments over a live field — not a panel
  grid), and the ambient budget is defined per-instrument with canvas
  rules.

### The re-base

- **Core skill rewritten**: flat `#04040A` material ground; a Materials &
  skeuomorphism section (off-segment/off-block ghosts, zero-offset glow
  halos, gradient-only textures); voice-token architecture (system /
  display+interactive / alarm / ok / warm-accent); a full Interactive
  Controls section so whole applications — forms, tables, dialogs,
  palettes — wear the language, not just dashboards; motion expanded to
  eight sanctioned classes including ambient instrument motion,
  choreographed cycles, interaction feedback, and boot/degauss
  transitions; review gate gains a materials check.
- **Style pack v2**: 34 items (was 14) — instruments (annotation-box,
  band-header, dotted-leader, block-meter, eq-tower, status-led,
  hazard-plate, magi-node…), controls (deck-button, deck-input,
  deck-toggle, deck-tabs, deck-modal, deck-toast, deck-table,
  deck-scrollbar), and motion flourishes; new `motion.css` flourish
  library, every keyframe tagged with its motivation class.
- **Demo app** (`demo/index.html`): self-contained fictional application
  ("HALCYON RELAY CONTROL") with four views — instrument OVERVIEW,
  sortable/latching LEDGER, forms-and-dialogs CONSOLE, and a live MOTION
  LAB — plus a skippable boot sequence. Works over `file://`.
- Worked-example reference updated to the current v3 MAGI-DECK binding.
- `docs/examples/command-deck-example.html` removed — superseded by the
  demo (its composition lives on as the OVERVIEW view).
- README rebuilt around the demo; screenshots recaptured.

## 1.1.0 — 2026-07-16

- **Four new skills**: `design-convert` (annotate an existing app in the
  interactive review tool, then convert it), `design-onboard` (author UX
  mockups first, iterate on them in the review tool, bind the approved
  design), `make-it-dope` (maximalist design pass), `make-it-better`
  (restrained refinement pass).
- **Style pack** (`core/assets/style-pack/`): 14 catalogued cyber-deck
  components as machine-readable `pack.json` + token-driven
  `style-pack.css` + visual `gallery.html`.
- **Interactive review tool** (`core/assets/review-tool/`,
  `core/scripts/`): local stdlib-Python annotation server + self-contained
  review page — pins/regions, comments, intent tags, style-pack assignment,
  annotations written to `.cyber-deck/annotations.json` for the agent to
  execute against.
- **Docs**: README rewritten with screenshots of example outputs; example
  command-deck mock at `docs/examples/command-deck-example.html`.

## 1.0.0 — 2026-07-11

- Initial release: the `cyber-deck` design-language skill with the
  TaxBot9000 worked-example reference.
