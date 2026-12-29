---
name: regression-testing
description: Functional regression testing. Before acceptance of any implementation.
---

# MS-28 — Functional regression testing

## Activate when
Before acceptance of any implementation.

## Dependencies
- `../baseline-capture/SKILL.md`
- `../nextjs-engineering/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Build route and interaction matrix including navigation, CTA, forms, project filters, employee gallery, contact, error/empty states and supporting admin auth as affected. Run actual available tests and use safe fixtures, not real lead submission. Check dead links, asset paths, console and build results; distinguish run from planned.

## Acceptance gate
Pass/fail/not-run matrix with reproductions and no unresolved release-critical regression.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
