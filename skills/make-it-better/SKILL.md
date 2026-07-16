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
`${CLAUDE_PLUGIN_ROOT}/core/assets/style-pack/style-pack.css` at hand for
reference implementations (borrow techniques from it, not wholesale
blocks).

## Step 1 — Audit

Screenshot the current state if a browser tool is available. Then score the
screen against each section of the design language and note concrete gaps:

- hex/oklch literals bypassing the token system (§7/§9)
- numeric readouts missing mono + `tabular-nums`; labels missing the
  uppercase/tracked display voice; long text wrongly uppercased (§8)
- unmotivated or decorative animation; missing `prefers-reduced-motion`
  handling (§4/§6)
- contrast failures on data readouts over translucent layers (§2)
- alert-hue discipline: orange used as decoration, or one red doing both
  negative-values and errors (§5/§7)
- bento drift: the screen collapsing back into a uniform card grid (§3)
- fake activity: spinners/sweeps not bound to real work (§4)

## Step 2 — Pick ~5

Rank the gaps by leverage (visible improvement ÷ diff size) and pick about
five. Typical winners, in rough priority order:

1. **Token hygiene** — route literals through tokens; collapse near-
   duplicate values onto existing tokens.
2. **Type voices** — `tabular-nums` on every number, tracking on labels;
   this alone makes a deck read as an instrument.
3. **Contrast repairs** — backing plates or alpha bumps where readouts fail
   AA on their composited background.
4. **Motion cleanup** — delete unmotivated loops; add the missing
   reduced-motion block. (Cutting bad motion is a refinement; adding new
   motion usually isn't — leave that to `make-it-dope`.)
5. **One anti-bento move per screen, max** — a single chamfer, one
   container break, or one leader-line callout where hierarchy already
   wants emphasis. Not a recomposition.
6. **Semantic-hue separation** — split conflated tokens (negative ≠ error,
   accent ≠ brand).

## Constraints (what "restrained" means)

- Minimal diff; every change justifiable in one line.
- No new dependencies, no layout rewrites, no new animation systems, no
  component-library forks.
- If the screen's problems genuinely need recomposition, say so and
  recommend `design-convert` or `make-it-dope` instead of overreaching here.

## Step 3 — Prove it

Re-screenshot, run the design language's §11 review gate on the touched
screens, and present the before/after with the ~5 changes listed, one line
each.

**Done when:** the picked fixes are applied, the diff is reviewably small,
and the §11 gate passes.
