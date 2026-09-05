---
name: design-onboard
description: Design a new cyber-deck UI from scratch — interview for the domain, author proper static-HTML UX mockups on the style pack, iterate through the interactive annotation page, then bind the approved design to the project as its design reference.
disable-model-invocation: true
argument-hint: "[project-root, defaults to cwd]"
---

# Design Onboard — new design, mockup first

For projects (or major new surfaces) adopting the cyber-deck language from
scratch. Unlike `design-convert`, there is no existing UI to annotate — you
author real UX mockups first, and the user reviews/annotates *those* until
the design is approved, before any product code is written.

**Prerequisites, load in order:**
1. The `cyber-deck` skill (the binding design language).
2. The style pack: `${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/pack.json`
   + `style-pack.css` + `motion.css` — mockups are built on these
   classes/tokens (`pack.json` is the catalog: instruments, controls, motion
   flourishes).
3. The demo app `${CLAUDE_PLUGIN_ROOT}/demo/index.html` — the reference
   for how a whole application (nav, tables, forms, dialogs) wears the
   language; show it to the user during the brief if they haven't seen it.

## Phase 1 — Brief

Interview the user, briefly (one round of questions, not a questionnaire):

- **Domain**: what does this machine monitor? What are the 3–6 core
  entities and the numbers the user actually acts on?
- **Screens**: which 2–4 screens matter first (usually: main deck, one
  detail view, one flow/settings)?
- **Event sources**: what real events does the backend report? (Motion must
  bind to these — §6. If there are none yet, the mockups stay static.)
- **Existing constraints**: brand names, component library already chosen,
  platform (web/desktop/mobile widths).

## Phase 2 — Author the mockups

For each agreed screen, write a static, self-contained HTML mockup at
`<project-root>/.cyber-deck/review/screens/<screen-name>.html`:

- Link the style pack with `<link rel="stylesheet"
  href="../style-pack/style-pack.css">` (the launcher copies the pack to
  `.cyber-deck/review/style-pack/`), and build on its classes; add mockup-
  specific CSS inline, tokens only.
- Fixture data must mirror the real domain (real entity names, plausible
  values) — a mockup full of lorem ipsum can't be evaluated as an
  instrument panel.
- Full design-language compliance: flat phosphor material, off-ghost
  instruments, anti-bento composition, three-voice type, system-speak
  labels, §8 control recipes for anything operable. Run the §14 review
  gate on each mockup before showing it.
- Target 1440px wide; no external requests; no build step.

## Phase 3 — Interactive review rounds

1. Launch the review tool:
   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/core/scripts/deck-review.sh" "<project-root>"
   ```
   HTML screens render live in an iframe; the user pins comments, marks
   regions, and assigns style-pack items exactly as in `design-convert`.
2. When the user says done, read
   `<project-root>/.cyber-deck/annotations.json`, revise the mockup HTML for
   every unresolved entry, set `resolved: true`, and tell the user to
   refresh for the next round.
3. Repeat until a round produces no new annotations, or the user approves
   explicitly.

## Phase 4 — Bind the design

The approved mockups become the project's design contract:

1. Write a project-level binding document (commit it in the project, e.g.
   `docs/design/` or a project skill) modeled on
   `${CLAUDE_PLUGIN_ROOT}/skills/cyber-deck/references/worked-binding.md`:
   the general language pinned to this domain — its token names, semantic
   hues, type utilities, event sources for motion, and per-screen
   composition notes distilled from the approved mockups.
2. Keep the mockups in `.cyber-deck/review/screens/` as the visual
   reference (they are the "what approved looks like" record).
3. Offer to implement: the binding doc + mockups + style pack are the spec.

**Done when:** every screen's mockup has zero unresolved annotations, the
user has approved the set, and the binding document is written into the
project.
