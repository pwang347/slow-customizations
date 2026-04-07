# Profiling Guide

## Backend

```bash
# Enable query logging to find slow queries
PGAPP_LOG_SLOW_QUERIES=1000 npm run dev:backend

# Profile Node.js CPU
node --prof dist/server.js
node --prof-process isolate-*.log > profile.txt

# k6 load test
k6 run scripts/load-test.js
```

## Frontend

```bash
# Vite bundle analysis
npm run build:analyze

# React DevTools Profiler
# Chrome DevTools Performance tab
# Lighthouse CI
npm run lighthouse
```
