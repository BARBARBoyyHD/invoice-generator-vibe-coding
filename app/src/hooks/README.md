# Custom Hooks

Reusable React hooks for encapsulating component logic.

## Naming Convention

- Use `use-{feature}.ts` format (e.g., `use-auth.ts`, `use-invoices.ts`)
- Hooks should be reusable across multiple components

## Examples

- **`use-auth.ts`** - Authentication logic wrapper
- **`use-invoices.ts`** - Invoice CRUD operations
- **`use-clients.ts`** - Client management
- **`use-dashboard.ts`** - Dashboard data fetching
- **`use-upload.ts`** - File upload logic
- **`use-debounce.ts`** - Debounce utility

## Conventions

- Hooks should be pure functions
- Return consistent object structure
- Handle loading and error states
- Type all parameters and return values
