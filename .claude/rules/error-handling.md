# Error Handling

Error handling: extend AppError base class, never throw raw Error in domain/application layers, use Result<T,E> pattern for expected errors

## Details

This rule applies to all files in the project. See the relevant sections in
`CLAUDE.md` for broader context.
