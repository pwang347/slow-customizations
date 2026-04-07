---
paths:
  - "backend/src/lib/redis/**"
---

# Redis Client

Redis client: always set TTL, use namespaced keys project:domain:entity:id, handle ECONNREFUSED gracefully

## Rationale

This rule applies specifically to files matching `backend/src/lib/redis/**` and ensures
consistency within that area of the codebase.

## Examples

See existing files in the matching path for reference implementations.
