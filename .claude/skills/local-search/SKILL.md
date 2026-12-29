---
name: local-search
description: Local SEO and discoverability. For content, metadata, structured data or URL changes.
---

# MS-20 — Local SEO and discoverability

## Activate when
For content, metadata, structured data or URL changes.

## Dependencies
- `../service-architecture/SKILL.md`
- `../brand-legacy/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Inspect lib/seo.ts, app/[city]/[service], sitemap and robots. Confirm service areas and business facts. Write unique useful local content; avoid doorway pages and duplicate copy. Validate canonicals, redirects, metadata, indexability, sitemap and truthful structured data. Keep preview environments noindex.

## Acceptance gate
Route-level SEO audit with validated metadata and no fabricated reviews or locality claims.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
