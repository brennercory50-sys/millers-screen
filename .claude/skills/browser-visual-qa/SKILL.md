---
name: browser-visual-qa
description: Browser and visual acceptance. For any public UI change before review.
---

# MS-27 — Browser and visual acceptance

## Activate when
For any public UI change before review.

## Dependencies
- `../responsive-mobile/SKILL.md`
- `../accessibility/SKILL.md`
- `../web-performance/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Capture actual browser renders at baseline viewports; inspect screenshots for crop, typography, spacing, overflow, visual polish and interaction states. Test Safari/WebKit, Chromium and Firefox when available; record skipped engines. Review console and network errors and verify animation and fallback. Compare against approved visual direction.

## Acceptance gate
Screenshot evidence and issues list; fix critical defects and recapture before passing.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
