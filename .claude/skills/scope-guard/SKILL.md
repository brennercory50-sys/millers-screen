---
name: scope-guard
description: Scope and approval guard. Before any change, release or external action.
---

# MS-02 — Scope and approval guard

## Activate when
Before any change, release or external action.

## Dependencies
- `../project-discovery/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Limit scope to public customer website and existing supporting APIs/admin lead tools. Exclude academy, employee training, payroll and workforce management. Do not merge to main, deploy, incur spend, change live integrations, or send real leads without authorization. Identify affected routes and owner-approved facts.

## Acceptance gate
Written change boundary; no production mutations or scope drift.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
