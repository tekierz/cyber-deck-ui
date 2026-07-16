# Changelog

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
