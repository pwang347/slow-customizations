# Migration Conventions

## Naming

`YYYYMMDDHHMMSS_verb_noun.ts`

Examples:
- `20240101120000_create_users.ts`
- `20240101120100_add_email_index_to_users.ts`
- `20240101120200_rename_status_to_state_in_orders.ts`

## Rules

- Always implement `down()` for rollback
- Never modify an existing migration in production
- Never drop a column in the same release as the code removal
- Add indexes on foreign keys
- Use transactions for data migrations
