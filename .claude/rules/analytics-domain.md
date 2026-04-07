---
paths:
  - "backend/src/domains/analytics/**"
---

# Analytics Domain

Analytics domain: async writes only never block request path, batch events, TTL 90 days default

## Rationale

This rule applies specifically to files matching `backend/src/domains/analytics/**` and ensures
consistency within that area of the codebase.

## Examples

See existing files in the matching path for reference implementations.
