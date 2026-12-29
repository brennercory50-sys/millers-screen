---
name: web-performance
description: Performance and media optimization. For new pages, media, animations or dependency changes.
---

# MS-25 — Performance and media optimization

## Activate when
For new pages, media, animations or dependency changes.

## Dependencies
- `../nextjs-engineering/SKILL.md`
- `../authentic-media/SKILL.md`
Read dependencies recursively before execution; apply only those relevant to the current task and record any unavailable evidence.

## Procedure
Measure real baseline and changed page under comparable conditions. Optimize responsive image formats, poster assets, lazy loading, fonts, caching and JS payload. Avoid huge autoplay media and loading unnecessary WebGL. Aim for LCP <=2.5s, CLS <=0.1 and INP <=200ms at real-user p75 when data exists; label lab proxies and unavailable field data.

## Acceptance gate
Repeatable measured before/after results, assets budget and no invented scores.

## Required evidence
Record skill ID, source references, actual changes, command or browser results where applicable, and blockers. Mark unavailable checks NOT RUN, never PASS. No deployment, live writes, paid services or disclosure of secrets without applicable authorization.
