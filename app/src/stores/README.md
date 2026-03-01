# Zustand Stores

Centralized state management using Zustand.

## Stores

- **`auth-store.ts`** - Authentication state (user, session, login/logout actions)
- **`ui-store.ts`** - UI state (sidebar toggle, modals, loading states)
- **`invoice-store.ts`** - Invoice state (for later implementation)
- **`invoice-form-store.ts`** - Invoice form state with React Hook Form integration
- **`client-store.ts`** - Client state management
- **`dashboard-store.ts`** - Dashboard state and metrics
- **`client-form-store.ts`** - Client form state

## Pattern

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMyStore = create<MyState>()(
  persist(
    (set, get) => ({
      // state and actions
    }),
    { name: 'my-store' }
  )
)
```

## Conventions

- Use TypeScript for type safety
- Use `persist()` middleware for localStorage when needed
- Keep stores focused on single domain
- Actions should be async-safe
