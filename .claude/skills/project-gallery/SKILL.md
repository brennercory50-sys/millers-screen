---
name: project-gallery
description: Project gallery and showcase. For project cards, carousels, jobs or lightboxes.
---

# MS-15 — Project gallery and showcase

## Activate when
For project cards, carousels, jobs or lightboxes.

## Dependencies
- `../authentic-media/SKILL.md`
- `../responsive-mobile/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect lib/projects.ts, app/jobs, app/showcase and gallery components. Group verified media by actual project; ensure one distinct job per showcase slide unless intentionally grouped. Preserve categories, accessible navigation and image attribution. Test loading, empty and error states and avoid misleading before/after pairs.

## Acceptance gate
No broken assets or duplicate unintended projects; carousel, filters and modal tested.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
