---
name: release-rollback
description: Release gates and rollback. Before merge or deployment, and after authorized release.
---

# MS-30 — Release gates and rollback

## Activate when
Before merge or deployment, and after authorized release.

## Dependencies
- `../adversarial-audit/SKILL.md`
- `../scope-guard/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Require exact tested SHA, owner-approved scope, clean build, critical regression and visual gates, reviewed environment and rollback plan. Confirm preview noindex and no unintended real submissions. Do not merge, deploy, modify live config or spend without explicit authorization. After authorized deployment verify health and safe smoke tests; record rollback trigger and known-good SHA.

## Acceptance gate
Release decision with evidence, approval state and rollback target; blocked gates prevent deployment.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
