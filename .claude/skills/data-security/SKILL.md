---
name: data-security
description: Secrets and data protection. For any integration, form, data access or configuration.
---

# MS-23 — Secrets and data protection

## Activate when
For any integration, form, data access or configuration.

## Dependencies
- `../scope-guard/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Never commit keys, tokens, customer records or local credential files; inspect only variable names and sanitized config. Verify server-only access and least privilege. Treat prior exposure as incident requiring owner-authorized rotation. Test input validation, output encoding, rate limiting and data minimization; keep public media free of private metadata.

## Acceptance gate
Secret and privacy review; known exposure documented without values; no credentials printed.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
