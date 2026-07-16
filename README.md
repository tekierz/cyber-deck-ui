# cyber-deck-ui

A Claude Code plugin for building UI that reads as a **cyberpunk /
retro-future / CRT / EVA-inspired instrument panel** instead of another
SaaS dashboard — and for getting existing apps there without losing the
user's intent along the way.

AI-generated UI drifts toward the same rounded-card bento grid every time.
This plugin ships a prescriptive design language that prevents that drift,
a **style pack** of ready-made components implementing it, an **interactive
local review tool** where you annotate screens and assign pack items to
specific elements, and four skills that put it all to work.

![Example command-deck screen](docs/screenshots/example-deck.png)
*Example output — a fictional "GHOSTNET OPS" telemetry deck built in the
language (source: `docs/examples/command-deck-example.html`).*

## How it works

- **The `cyber-deck` skill** is the binding design language: layered
  translucency with a hard WCAG AA floor, anti-bento composition (seven
  concrete techniques), motivated motion only, NGE/EVA vocabulary, CRT
  texture with performance rules, validated color + three-voice typography,
  and a six-step review gate.
- **The style pack** (`core/assets/style-pack/`) is the language made
  machine-readable: 14 catalogued items (chamfered panels, MAGI status
  blocks, seven-seg heroes, leader-line callouts, …) as `pack.json` +
  token-driven CSS, so Claude pulls proven implementations instead of
  re-deriving them.

![Style pack gallery](docs/screenshots/style-pack-gallery.png)
*The 14 style-pack items (`core/assets/style-pack/gallery.html`).*

- **The review tool** closes the loop with you. A skill captures (or
  authors) your screens, then launches a local page — stdlib Python server,
  `127.0.0.1` only, nothing leaves your machine — where you drop pins and
  regions on the UI, comment on them, tag an intent (`convert / restyle /
  keep / remove / question`), and assign style-pack items to specific
  elements. Saving writes `.cyber-deck/annotations.json` in your project;
  Claude reads it and executes, marking each annotation resolved.

![Interactive review tool](docs/screenshots/review-tool.png)
*Annotating a screen: pins, regions, intents, and style-pack assignment.*

## Install

From the tikiLabMarket marketplace:

```bash
/plugin marketplace add tekierz/tikiLabMarket
/plugin install cyber-deck-ui@tikiLabMarket
```

Or straight from this repo:

```bash
/plugin marketplace add tekierz/cyber-deck-ui
/plugin install cyber-deck-ui@cyber-deck-ui
```

Then reload with `/reload-plugins`.

## Skills

| Skill | What it does |
| --- | --- |
| `cyber-deck` | The design language itself. Loaded (automatically) before any UI work in a project that has adopted the aesthetic. |
| `design-convert` | Re-skin an **existing** project: captures your current screens, opens the review tool for you to annotate and assign pack items, then executes the conversion — tokens first, then per-screen recomposition — until every annotation is resolved. |
| `design-onboard` | Start a **new** design properly: brief interview, real static-HTML UX mockups built on the style pack, review-tool iteration rounds on the mockups, then the approved design is bound to the project as its design reference. |
| `make-it-dope` | The maximalist pass: pushes layering, motion, EVA vocabulary, and CRT texture to the ceiling — while holding the contrast, reduced-motion, and performance floors. Before/after screenshots included. |
| `make-it-better` | The restrained pass: audits a screen against the language and applies only the ~5 highest-leverage subtle fixes (token hygiene, type voices, contrast repairs, motion cleanup) with a minimal diff. |

Run the four workflow skills by name (`/design-convert`, `/design-onboard`,
`/make-it-dope`, `/make-it-better`). In a repo committed to the aesthetic,
add a line to your `CLAUDE.md` such as:

> Load the `cyber-deck` skill before any UI work.

`skills/cyber-deck/references/taxbot9000-example.md` shows the language
bound to one real application, as a template for writing your own
project-level binding (which `design-onboard` produces for you).

## License

Apache-2.0
