---
name: nextjs-engineering
description: Next.js architecture and maintainability. For code, framework changes or component refactors.
---

# MS-21 — Next.js architecture and maintainability

## Activate when
For code, framework changes or component refactors.

## Dependencies
- `../baseline-capture/SKILL.md`
- `../scope-guard/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect package.json, lockfile, App Router, client/server boundaries, current Node version and existing conventions. Make small coherent changes; preserve contracts. Verify dependency compatibility against authoritative docs before upgrade; avoid gratuitous packages. Run typecheck, lint and production build using repository scripts when available.

## Acceptance gate
Changed-file map and actual command results; no unsupported framework migration or lockfile drift.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
