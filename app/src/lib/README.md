# Library Code

Utility functions, helpers, and library code.

## Structure

- **`supabase/`** - Supabase client configuration (browser + server)
- **`api/`** - API helpers and base handlers
- **`utils/`** - Utility functions (cn, format, calculate)
- **`validations/`** - Zod schemas for validation
- **`constants/`** - Application constants

## Conventions

- Functions should be pure and testable
- Export named exports only (no default exports)
- Type all functions with TypeScript
- Keep functions small and focused
