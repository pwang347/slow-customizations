---
paths:
  - "backend/src/lib/db/**"
---

# Postgres Client

Postgres client: connection pool max 20, query timeout 30s, log slow queries >1s, health check endpoint

## Rationale

This rule applies specifically to files matching `backend/src/lib/db/**` and ensures
consistency within that area of the codebase.

## Examples

See existing files in the matching path for reference implementations.
