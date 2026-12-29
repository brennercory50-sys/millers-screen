---
name: companycam-integration
description: CompanyCam integration. For gallery API, project ingestion or synchronization.
---

# MS-14 — CompanyCam integration

## Activate when
For gallery API, project ingestion or synchronization.

## Dependencies
- `../authentic-media/SKILL.md`
- `../api-reliability/SKILL.md`
- `../data-security/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect lib/companycam.ts and app/api/companycam routes; verify actual API contracts using authorized read-only access. Keep tokens server-side. Check pagination, timeouts, cache, normalization, duplicates, stale fallback and authorized publication status. Filter private job data and locations. Use fixtures if access unavailable.

## Acceptance gate
Mocked and authorized integration tests distinguished; no private metadata exposed; errors handled.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
