# cyber-deck-ui

A Claude Code plugin that ships the **cyber-deck design language** — a
complete, prescriptive design skill for building UI that reads as a
cyberpunk / retro-future / CRT / EVA-inspired **instrument panel** instead
of another SaaS dashboard.

## What You Get

One skill, `cyber-deck`, that Claude loads before any UI, mock, styling, or
component work in a project that has adopted the aesthetic. It covers:

- **Layered translucency** — opacity encodes hierarchy, with a hard WCAG AA
  floor for critical readouts against their *composited* background
- **Anti-bento composition** — seven concrete techniques (clip-path
  chamfers, off-axis alignment, interlocking panels, container breaks, HUD
  callouts…) so screens never collapse into uniform card grids
- **Motivated motion** — heavy motion is welcome, but every animation must
  name its purpose or get cut; ambient layers capped at ~5–8% alpha
- **NGE/EVA vocabulary** — warning stripes, angular HUD frames,
  system-speak labels, MAGI-style status blocks, orange-as-alert-only
- **CRT texture with performance rules** — transform/opacity-only
  animation, backdrop-filter caps, mandatory `prefers-reduced-motion`
- **Color & typography systems** — a dark `#0D0E15` ground, a
  contrast-validated categorical chart palette, and a three-voice type
  system with tabular-nums for all data readouts
- **A six-step review gate** to run before shipping any screen

The skill is project-agnostic. `skills/cyber-deck/references/taxbot9000-example.md`
shows the language bound to one real application as a template for writing
your own project-level binding.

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

Then reload:

```bash
/reload-plugins
```

## Usage

Nothing to configure. Once installed, ask Claude for UI work in the
cyber-deck style ("mock the dashboard in the cyber-deck language") or tell
it to load the skill explicitly. In a repo committed to the aesthetic, add
a line to your `CLAUDE.md` such as:

> Load the `cyber-deck` skill before any UI work.

## License

Apache-2.0
