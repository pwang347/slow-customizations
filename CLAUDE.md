# Project Instructions

This is a multi-tenant SaaS platform monorepo. Claude Code reads this file at
session start and uses it for persistent context.

@.claude/CLAUDE.md

## Quick Reference

- Build: `npm run build`
- Test: `npm test`
- Lint: `npm run lint`
- Deploy staging: `npm run deploy:staging`

## Critical Constraints

- Never hard-delete data — use soft deletes (`deleted_at`)
- All API changes require an OpenAPI spec update
- Parameterized queries only — no string concatenation in SQL
- Secrets live in Vault — never in `.env` files committed to git

## Domains

| Domain | Owner | Slack |
|---|---|---|
| auth | @team-identity | #auth-dev |
| billing | @team-billing | #billing-dev |
| users | @team-platform | #platform-dev |
| analytics | @team-data | #analytics-dev |
| notifications | @team-platform | #notif-dev |

## Architecture Decision Records

See `docs/adr/` for all architectural decisions. Run `/adr` skill to create a
new one.

## Import additional context

@docs/architecture-overview.md
