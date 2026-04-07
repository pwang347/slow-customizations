# Feature Flag Lifecycle

1. **Create**: add to LD + codebase behind flag
2. **Rollout**: gradual % rollout to users
3. **GA**: 100% enabled for 2+ weeks
4. **Cleanup**: remove flag + dead code path
5. **Archive**: archive in LaunchDarkly

## Conventions

- Flag keys: `kebab-case`
- TypeScript constant: `SCREAMING_SNAKE_CASE`
- Always default to `false` for new flags
- Document expected removal sprint in code comment
