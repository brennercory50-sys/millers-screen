---
name: accessibility
description: Accessibility and inclusive interaction. For all public UI and interactive features.
---

# MS-26 — Accessibility and inclusive interaction

## Activate when
For all public UI and interactive features.

## Dependencies
- `../scope-guard/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Use semantic HTML, visible focus, keyboard navigation, labeled fields, meaningful alt text, reduced motion, dialog focus management and accessible errors. Check contrast and WCAG 2.2 AA targets; use automated checks plus manual keyboard and screen-reader sampling where available. Avoid declaring full compliance from scanners alone.

## Acceptance gate
Automated and manual results with blockers identified; critical keyboard and form paths pass.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
