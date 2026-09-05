# cyber-deck-ui

A Claude Code plugin for building software that looks and feels like a
**powered-on instrument panel** — cyberpunk / retro-future / CRT /
EVA-inspired — and for getting whole applications there: navigation,
tables, forms, and dialogs, not just dashboards.

AI-generated UI drifts toward the same rounded-card bento grid every time.
This plugin ships a prescriptive design language distilled from a real
shipped application, a **36-item style pack** implementing it (including
canvas/SVG instrument helpers), an in-repo **demo app** proving it end to
end, an **interactive review tool** where you annotate screens and assign
pack items to specific elements, and four skills that put it all to work.

![Demo app — live telemetry hero band](docs/screenshots/demo-overview.png)
*The demo's hero band: SVG seven-seg readouts with off-segment ghosts
floating over a live canvas contour field (`sensor-field.js`) — wobbling
at 30fps, drawn phosphor on a flat near-black ground.*

![Demo app — status and tribunal bands](docs/screenshots/demo-bands.png)
*Scrolling band flow: breathing VU equalizer with rising energy bands,
channel-burn block meters, and the watchdog tribunal — hex analyst cores
wired with traveling deliberation pulses and alarm finding cards. The
deck idles at ~57 concurrent ambient animations plus two canvas loops,
every one motivated and reduced-motion safe.*

## The material

The language is **flat phosphor, not glass**: an anime screen-graphic
ground (`#04040A`) where information is drawn in glowing strokes. No
`backdrop-filter`, no translucent cards, no bevels — depth comes from
overlapping drawn elements and zero-offset glow halos. Its signature
skeuomorphism is the **off-ghost**: every lit LED segment, meter block,
and pilot lamp renders over its faint unlit twin, so the hardware is
visible even when dark. Color is organized as semantic **voices** (system
chrome · display+interactive · alarm · status · warm accent) that each
project binds to its own hues.

## What's in the box

- **The `cyber-deck` skill** — the binding design language: the material
  ground, materials & skeuomorphism, voice tokens, anti-bento composition,
  eight motivated motion classes (from ambient instrument loops to
  choreographed deliberation cycles and boot sequences), a full
  interactive-controls spec (buttons, inputs, toggles, tabs, modals,
  toasts, tables, scrollbars, loading/empty states), and a seven-step
  review gate.
- **The style pack** (`core/assets/style-pack/`) — 36 catalogued items in
  `pack.json` with token-driven implementations in `style-pack.css`, the
  `motion.css` flourish library (every keyframe tagged with its
  motivation class), and two dependency-free instrument helpers:
  `sensor-field.js` (the live canvas contour field) and `sevenseg.js`
  (true SVG seven-segment digits with off-ghosts) — all rendered in
  `gallery.html`.

![Style pack gallery](docs/screenshots/style-pack-gallery.png)
*The style-pack specimen sheet: instruments, controls, and motion.*

- **The demo app** (`demo/index.html`) — "HALCYON RELAY CONTROL", a
  self-contained fictional application: instrument OVERVIEW, sortable
  LEDGER with row latching and a hazard latch bar, CONSOLE with forms,
  toggles, modals and toasts, and a live MOTION LAB — behind a skippable
  CRT boot sequence. Open it straight from the repo:

  ```bash
  open demo/index.html   # works over file://, zero dependencies
  ```

![Demo app — CONSOLE forms and dialogs](docs/screenshots/demo-console.png)
*Forms, toggles, button tiers, and the hazard modal — the language on
ordinary app surfaces.*

- **The review tool** — a skill captures (or authors) your screens, then
  launches a local page (stdlib Python, `127.0.0.1` only) where you drop
  pins and regions, comment, tag an intent, and assign style-pack items to
  elements. Saving writes `.cyber-deck/annotations.json`; Claude reads it
  and executes, marking each annotation resolved.

![Interactive review tool](docs/screenshots/review-tool.png)
*Annotating a screen: pins, regions, intents, and style-pack assignment.*

## Install

From the Dalt's Bazar marketplace:

```bash
/plugin marketplace add tekierz/dalts-bazar
/plugin install cyber-deck-ui@dalts-bazar
```

Then reload with `/reload-plugins`.

**Prerequisites.** The review tool needs `python3` and `curl` on your PATH
(stdlib only, no packages). Automatic screenshot capture in `design-convert`
and the `make-it-*` passes needs a browser tool (Playwright MCP or Claude in
Chrome); without one, drop PNGs into `.cyber-deck/review/screens/` yourself.

## Skills

| Skill | What it does |
| --- | --- |
| `cyber-deck` | The design language itself. Loaded (automatically) before any UI work in a project that has adopted the aesthetic. |
| `design-convert` | Re-skin an **existing** project: captures your current screens, opens the review tool for you to annotate and assign pack items, then executes the conversion — tokens first, then per-screen recomposition — until every annotation is resolved. |
| `design-onboard` | Start a **new** design properly: brief interview, real static-HTML UX mockups built on the style pack, review-tool iteration rounds on the mockups, then the approved design is bound to the project as its design reference. |
| `make-it-dope` | The maximalist pass: pushes materials, motion, EVA vocabulary, and flourishes to the ceiling — while holding the contrast, reduced-motion, and performance floors. Before/after screenshots included. |
| `make-it-better` | The restrained pass: audits a screen against the language and applies only the ~5 highest-leverage subtle fixes (material repairs, token hygiene, type voices, contrast, motion cleanup) with a minimal diff. |

Run the four workflow skills by name (`/design-convert`, `/design-onboard`,
`/make-it-dope`, `/make-it-better`). In a repo committed to the aesthetic,
add a line to your `CLAUDE.md` such as:

> Load the `cyber-deck` skill before any UI work.

`skills/cyber-deck/references/worked-binding.md` is the complete "MAGI
DECK" binding — every hue, alpha step, instrument recipe, and motion
period — so the look can be recreated exactly, and it doubles as the
template for your own project-level binding (which `design-onboard`
produces for you).

## Changelog

- **2.0.0** (2026-07-19) — flat-phosphor re-base, whole-app controls, demo app,
  36-item pack. Full history in [CHANGELOG.md](CHANGELOG.md).

## License

Apache-2.0
