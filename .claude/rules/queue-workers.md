---
paths:
  - "backend/src/workers/**"
---

# Queue Workers

Queue workers: idempotent handlers, dead-letter-queue for failures, structured logging per job, max 3 retries

## Rationale

This rule applies specifically to files matching `backend/src/workers/**` and ensures
consistency within that area of the codebase.

## Examples

See existing files in the matching path for reference implementations.
