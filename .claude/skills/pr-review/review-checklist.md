# PR Review Checklist

## Code Quality
- [ ] Functions are small and focused
- [ ] No duplicated code (DRY)
- [ ] Naming is clear and consistent
- [ ] No commented-out code
- [ ] TODO comments have ticket numbers

## Testing
- [ ] Unit tests cover the change
- [ ] Edge cases are tested
- [ ] No test relies on implementation details

## Performance
- [ ] No N+1 queries
- [ ] No blocking I/O on hot paths
- [ ] Cache invalidation is correct

## Documentation
- [ ] Public APIs have JSDoc
- [ ] CLAUDE.md updated if needed
- [ ] OpenAPI spec updated if API changed
