# Performance Optimization Patterns

## Database
- Add missing index (check EXPLAIN ANALYZE)
- Rewrite N+1 as JOIN or use DataLoader
- Add Redis cache with appropriate TTL
- Move heavy queries to background job

## Node.js
- Move CPU work off main thread (worker_threads)
- Batch I/O operations with Promise.all
- Use streaming for large payloads
- Avoid synchronous operations on hot path

## React
- React.memo for expensive pure components
- useMemo for expensive computations
- Virtual list for >100 rendered items
- Code-split with React.lazy
- Optimize images (WebP, sizes, lazy)
