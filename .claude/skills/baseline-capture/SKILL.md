---
name: baseline-capture
description: Baseline and preservation. Before redesign, dependency migration or refactor.
---

# MS-03 — Baseline and preservation

## Activate when
Before redesign, dependency migration or refactor.

## Dependencies
- `../project-discovery/SKILL.md`
- `../scope-guard/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Record current route inventory, screenshots at mobile and desktop, navigation, forms, galleries, API contracts and build/test results where available. Record actual commands, exit codes and limitations. Preserve existing routes and approved assets; document deliberate replacements.

## Acceptance gate
Baseline matrix with pass/fail/not-run and evidence references.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
