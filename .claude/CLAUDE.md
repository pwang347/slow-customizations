# Extended Project Instructions

## Monorepo Layout

```
frontend/    React + TypeScript SPA (Vite)
backend/     Node.js + Express REST API (ESM)
shared/      Shared TS types + utilities
infra/       Terraform infrastructure
scripts/     Python 3.12 build/maintenance scripts
docs/        ADRs, runbooks, API specs
```

## Tech Stack Versions

- Node.js 22 LTS (ESM only)
- TypeScript 5.x, strict mode
- PostgreSQL 16
- Redis 7
- React 19
- Terraform 1.9

## Environment Variables

See `.env.example` for required variables. Production secrets are in Vault.
Never commit real secrets.

## Running Locally

```bash
# Install all deps
npm install

# Start all services
docker compose up -d

# Start backend dev server
npm run dev:backend

# Start frontend dev server
npm run dev:frontend

# Run all tests
npm test
```

## Deployment Flow

PRs merge to `main` → auto-deploy to staging → manual approval → prod.
Blue-green deployments. Rollback if error rate > 1% in 5 min.

## On-call Rotation

PagerDuty integration in `docs/runbooks/on-call.md`. Escalation path:
L1 on-call → L2 tech lead → L3 architect.
