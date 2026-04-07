---
paths:
  - "backend/migrations/**/*.ts"
---

# Migration Files

Migrations: always reversible (up + down), never modify existing migrations in prod, sequential numbering

## Rationale

This rule applies specifically to files matching `backend/migrations/**/*.ts` and ensures
consistency within that area of the codebase.

## Examples

See existing files in the matching path for reference implementations.
