---
name: team-integrity
description: Team identity and gallery integrity. For team pages, portraits, biographies or roster changes.
---

# MS-12 — Team identity and gallery integrity

## Activate when
For team pages, portraits, biographies or roster changes.

## Dependencies
- `../brand-legacy/SKILL.md`
- `../authentic-media/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect lib/team.ts, team-card, employee-modal and public/team. Match photo to approved identity and role; preserve existing main portraits and memorial unless explicit authorization. Do not conflate similarly named employees. Extra photos belong in individual galleries when approved. Check every path, duplicates, modal alt text and mobile layout. Obtain permission for new publication.

## Acceptance gate
Roster/image mapping verified; ambiguous identities quarantined; no silent deletion or reassignment.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
