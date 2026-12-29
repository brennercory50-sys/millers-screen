---
name: auth-admin-privacy
description: Admin authorization and privacy. For auth, lead administration or private data.
---

# MS-24 — Admin authorization and privacy

## Activate when
For auth, lead administration or private data.

## Dependencies
- `../data-security/SKILL.md`
- `../nextjs-engineering/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect lib/auth.ts, NextAuth routes and admin endpoints; verify server-side permissions for each sensitive route and object. Test unauthenticated, unauthorized and authorized fixture requests. Use appropriate session/cookie controls, CSRF protections and limited retention. Do not expand workforce or payroll scope.

## Acceptance gate
Authorization matrix and negative tests; no public access to private lead records.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
