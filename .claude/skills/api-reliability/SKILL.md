---
name: api-reliability
description: API resilience and observability. For server routes, webhooks, forms or third-party APIs.
---

# MS-22 — API resilience and observability

## Activate when
For server routes, webhooks, forms or third-party APIs.

## Dependencies
- `../nextjs-engineering/SKILL.md`
- `../data-security/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Define input/output contracts, validation, authorization, request IDs, bounded timeouts, safe retry policy and idempotency where needed. Distinguish transient from permanent failures. Redact sensitive logs. Test timeout, malformed payload, non-2xx and duplicate events using safe fixtures; avoid unsafe writes to production.

## Acceptance gate
Contract and failure matrix with observable redacted errors and no duplicate side effects.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
