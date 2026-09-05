---
name: make-it-better
description: Restrained cyber-deck refinement pass — audit a screen against the design language and apply only the ~5 highest-leverage subtle fixes with a minimal diff. For polish, drift correction, or a tasteful upgrade without a redesign.
disable-model-invocation: true
argument-hint: "[screen/route or path to focus on]"
---

# Make It Better — the restrained pass

The subtle sibling of `make-it-dope`. Same design language, opposite
posture: smallest diff that most improves the screen. No redesigns, no new
layout systems, no drama.

**Prerequisites:** load the `cyber-deck` skill; have
`${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/style-pack.css` (and
`motion.css`) at hand for reference implementations (borrow techniques
from them, not wholesale blocks).

## Step 1 — Audit

Screenshot the current state if a browser tool is available. Then score the
screen against each section of the design language and note concrete gaps:

- **glass/plastic drift**: `backdrop-filter`, translucent panel fills,
  bevels/emboss, noise textures — all rejected material (§2/§3)
- **dead hardware**: lit segments/meters with no off-ghost underlay;
  glow that blurs digits instead of haloing them (§3)
- hex/oklch literals bypassing the token system; the warm accent framing
  panels or coloring labels (§4/§10)
- numeric readouts missing mono + `tabular-nums`; labels missing the
  uppercase/tracked display voice; long text wrongly uppercased (§11)
- unmotivated or decorative animation; ambient instruments over the
  ~4/screen density budget (§6 counts instruments, not keyframes); missing
  `prefers-reduced-motion` handling
- controls off-language: active states not inverted, missing focus ring,
  disabled going translucent instead of dimming, skeleton shimmer where
  voice-narrated loading belongs (§8)
- contrast failures on data readouts (§2)
- one red doing both negative-values and errors (§10)
- bento drift: the screen collapsing back into a uniform card grid (§5)
- fake activity: spinners/sweeps not bound to real work; hazard stripes
  crawling with no live alarm (§6/§7)

## Step 2 — Pick ~5

Rank the gaps by leverage (visible improvement ÷ diff size) and pick about
five. Typical winners, in rough priority order:

1. **Material repairs** — strip a stray `backdrop-filter`/translucent
   fill back to the flat ground; add the missing off-ghost under a lit
   meter or seven-seg (a one-liner that sells the whole material).
2. **Token hygiene** — route literals through tokens; collapse near-
   duplicate values onto existing tokens; re-cage an escaped warm accent.
3. **Type voices** — `tabular-nums` on every number, tracking on labels;
   this alone makes a deck read as an instrument.
4. **Contrast repairs** — backing plates or alpha bumps where readouts
   fail AA on their composited background.
5. **Motion cleanup** — delete unmotivated loops, enforce the density
   budget; add the missing reduced-motion block; add *at most one* small
   sanctioned flourish where it clarifies state (an LED pulse on a live
   connection, press feedback on buttons). Bigger motion belongs to
   `make-it-dope`.
6. **One anti-bento move per screen, max** — a single chamfer, one
   container break, or one leader-line callout where hierarchy already
   wants emphasis. Not a recomposition.
7. **Control alignment** — the cheapest §8 fixes: focus ring, `::selection`,
   active-state inversion on tabs/chips, disabled-by-dimming.

## Constraints (what "restrained" means)

- Minimal diff; every change justifiable in one line.
- No new dependencies, no layout rewrites, no new animation systems, no
  component-library forks.
- If the screen's problems genuinely need recomposition, say so and
  recommend `design-convert` or `make-it-dope` instead of overreaching here.

## Step 3 — Prove it

Re-screenshot, run the design language's §14 review gate on the touched
screens, and present the before/after with the ~5 changes listed, one line
each.

**Done when:** the picked fixes are applied, the diff is reviewably small,
and the §14 gate passes.
