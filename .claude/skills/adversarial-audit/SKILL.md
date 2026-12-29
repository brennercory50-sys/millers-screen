---
name: adversarial-audit
description: Independent adversarial review. Before final delivery or release recommendation.
---

# MS-29 — Independent adversarial review

## Activate when
Before final delivery or release recommendation.

## Dependencies
- `../browser-visual-qa/SKILL.md`
- `../regression-testing/SKILL.md`
- `../data-security/SKILL.md`
- `../evidence-continuity/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Challenge visual, factual and engineering claims against independent evidence. Look for fake imagery, identity mismatches, lost leads, exposed secrets, accessibility failures, unapproved scope and misleading benchmarks. Re-test representative failures after fixes. If independent reviewer unavailable, label self-review and its limitation.

## Acceptance gate
Severity-ranked findings, evidence and unresolved risks; no false certification.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
