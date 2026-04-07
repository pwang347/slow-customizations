# Migrations

DB migrations: never modify prod directly, reversible migrations, test rollback before merge, never drop columns same release as code removal

## Details

This rule applies to all files in the project. See the relevant sections in
`CLAUDE.md` for broader context.
