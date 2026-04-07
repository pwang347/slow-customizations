# Common Debugging Patterns

## Async Issues

- Missing `await` on async call
- Race condition in parallel execution
- Promise rejection not caught

## Type Errors

- `undefined` where value expected — check optional chaining
- Type narrowing not applied — add type guard
- Generic constraint violated — check type parameter

## Database Issues

- N+1 query — use JOIN or DataLoader
- Missing transaction — wrap multi-table writes
- Stale data — check cache invalidation

## Network Issues

- CORS — check origin allowlist
- Auth — check token expiry and refresh logic
- Timeout — check 5000ms limit on external calls
