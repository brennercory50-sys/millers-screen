---
name: motion-interaction
description: Motion and microinteraction. For animation, loading sequences, transitions or scroll effects.
---

# MS-08 — Motion and microinteraction

## Activate when
For animation, loading sequences, transitions or scroll effects.

## Dependencies
- `../visual-art-direction/SKILL.md`
- `../accessibility/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Specify motion purpose, timing, easing, trigger and fallback. Prefer transform/opacity and avoid scroll hijacking. Pause background animation offscreen, honor reduced-motion and keyboard navigation, and measure actual layout shifts. Never block essential content behind an intro.

## Acceptance gate
Reduced-motion and normal-motion tests; no interaction obstruction.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
