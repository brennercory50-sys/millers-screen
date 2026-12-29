---
name: lead-conversion
description: Lead capture and conversion. For quote forms, contact CTAs or customer funnels.
---

# MS-18 — Lead capture and conversion

## Activate when
For quote forms, contact CTAs or customer funnels.

## Dependencies
- `../service-architecture/SKILL.md`
- `../api-reliability/SKILL.md`
- `../data-security/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Map visitor to quote/contact flow, inspect hero-lead-form, lead-form, lead APIs and admin lead view. Ask only necessary information; validate on server; preserve entered values on recoverable failure. Prevent duplicates, surface true success only after durable acceptance, and verify safe test delivery without contacting real customers. Track consent and opt-outs.

## Acceptance gate
End-to-end fixture for success, invalid input, network failure and duplicate submission; no lost or falsely acknowledged leads.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
