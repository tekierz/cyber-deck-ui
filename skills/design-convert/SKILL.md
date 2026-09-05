---
name: design-convert
description: Convert an existing project's UI to the cyber-deck design language via an interactive annotation session — capture current screens, let the user pin comments and assign style-pack items in a local review page, then execute the conversion screen by screen.
disable-model-invocation: true
argument-hint: "[project-root, defaults to cwd]"
---

# Design Convert — re-skin an existing project

Walk an existing app into the cyber-deck language. The user stays in the
loop through a local review page where they annotate their current UI and
assign style-pack items to specific elements; you execute against those
annotations.

**Prerequisites, load in order:**
1. The `cyber-deck` skill (the binding design language — every rule applies).
2. The style pack catalog: `${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/pack.json`
   (the catalog of ready-made implementations of the language — instruments,
   controls, and motion flourishes; CSS in `style-pack.css` + `motion.css`
   next to it — pull item CSS as starting points instead of re-deriving).
3. For a living reference of the target feel, open
   `${CLAUDE_PLUGIN_ROOT}/demo/index.html` — the full demo app.

## Phase 1 — Inventory the project

1. Identify the project root (argument, else cwd) and map the main screens:
   routes/pages, the 3–8 views a user actually lives in.
2. Find the seams the conversion will go through: the design-token system
   (CSS variables, Tailwind config, theme files), the component library
   (shadcn/radix/MUI/…), global stylesheets. Note them — §12 of the design
   language says the conversion REPLACES token values while keeping
   variable names.
3. Capture the current state: screenshot each main screen at 1440px wide
   into `<project-root>/.cyber-deck/review/screens/` with meaningful names
   (`dashboard.png`, `settings.png`). Use an available browser tool
   (Playwright MCP, claude-in-chrome) against the running app. If you
   cannot run the app or have no browser tool, create the directory and ask
   the user to drop PNGs in it, then continue.

## Phase 2 — Interactive annotation session

1. Launch the review tool:
   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/core/scripts/deck-review.sh" "<project-root>"
   ```
   It copies the review UI + style pack into `.cyber-deck/review/`, builds
   the screen manifest, starts (or reuses) a local server on
   `127.0.0.1:4909`, and prints the URL.
2. Give the user the URL and one-line instructions: click to drop a pin,
   drag to mark a region, give each annotation a comment, an intent
   (`convert / restyle / keep / remove / question`), and optionally assign
   style-pack items from the palette. Save writes everything back for you.
3. Wait for the user to say they're done (or they may tell you to check
   progress — read the annotations file at any time).

## Phase 3 — Read the annotations

Read `<project-root>/.cyber-deck/annotations.json`. Entries with
`resolved: false` are the work list. Group by screen; treat `keep` intents
as constraints (do not touch those elements' function), `question` intents
as things to answer before coding.

## Phase 4 — Convert

Order of operations (from the design language §12):

1. **Tokens first**: rewrite the project's token *values* to the voice
   architecture (§4, §10) while keeping every variable *name* so the
   component library keeps working. Add the tokens the language needs
   (voices with alpha steps, alarm, stripes, glows, ghost alphas). One
   commit-sized change, app still runs.
2. **Shared chrome**: navigation, page frames, headers, and the §8
   interactive-control recipes (buttons, inputs, tabs, modals, tables) —
   these carry the language into every corner of the app.
3. **Per-screen recomposition**, ordered by annotation density (most
   annotated screen first). For each annotation, honor its intent and
   assigned pack items: copy the item's CSS from `style-pack.css` and adapt
   it into the project's token system (no `--cd-*` literals left behind —
   map them to the project's tokens).
4. Anti-bento recomposition (§5) is part of the conversion, not garnish —
   a converted screen that is still a uniform card grid is not converted.

## Phase 5 — Close the loop

1. Set `resolved: true` on each addressed annotation (never delete entries —
   the file is the review record).
2. Re-screenshot the converted screens into `screens/` (overwriting), rerun
   the launcher (it rebuilds the manifest), and offer the user a re-review
   round. Repeat Phases 2–5 until no unresolved annotations remain.
3. Run the design language's §14 review gate on the final result.

**Done when:** every annotation is resolved (or explicitly deferred by the
user) and the §14 gate passes on each converted screen.
