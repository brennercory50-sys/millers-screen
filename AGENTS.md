# Miller's Screen — project execution instructions

The canonical skill library is `.claude/skills/REGISTRY.json` (30 skills). Claude can discover individual SKILL.md files; Codex and other agents must use this registry explicitly. This library is project guidance, not executable plugins.

## Required routing
1. Before substantive work, read the current project instructions, registry, MS-01 through MS-04 and relevant source files. Record branch/SHA and current baseline.
2. Choose the smallest relevant skill set. Read the full selected SKILL.md files and their transitive dependencies, deduplicating reads. Apply acceptance gates; distinguish a loaded procedure from an executed check.
3. For visual changes use MS-05, MS-10, MS-27; for team/gallery use MS-12/MS-15; for CompanyCam use MS-14; for lead flows use MS-18; for releases use MS-30. Add dependencies and task-specific skills. MS-29 review before final implementation acceptance.
4. Record actual files changed, tests/screenshots, evidence, blockers, spending and next action. Never claim unavailable checks passed. Avoid uploading confidential evidence into this public repository.

## Non-negotiable scope
Customer-facing website and existing supporting integrations only. Do not add Miller's Academy, staff training, payroll, timesheets or internal workforce systems. Preserve original branding, confirmed employee identities, memorial, approved main portraits and real project media. Use verified claims. Never silently replace an approved image or present generated visuals as real completed work.

## Production boundary
Work on an isolated branch. No merge/push to main, deployment, live config changes, paid usage, external messages or real lead submissions unless separately authorized. Keep secrets and customer data out of git and logs. Preserve working functionality and existing URLs or explicitly map redirects. Read relevant current source before assuming old instructions still apply.
