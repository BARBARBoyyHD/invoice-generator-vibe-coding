# TypeScript Types

Centralized type definitions for the application.

## Structure

- **`database.ts`** - Auto-generated types from Supabase schema
- **`invoice.ts`** - Invoice-specific types and interfaces
- **`client.ts`** - Client types
- **`transaction.ts`** - Transaction types
- **`api.ts`** - API response types

## Type Generation

Generate types from Supabase schema:

```bash
npx supabase gen types typescript --project-id <id> > src/types/database.ts
```

## Usage

```typescript
import { Database } from '@/types/database'

type Invoice = Database['public']['Tables']['invoices']['Row']
type InsertInvoice = Database['public']['Tables']['invoices']['Insert']
```

## Conventions

- Use TypeScript interfaces for complex types
- Use type aliases for simple unions
- Keep types in sync with database schema
- Export types from index files if needed
