## Context

The Invoice Generator App currently allows adding clients only during invoice creation, stored as part of invoice data. Users need a dedicated client management system to:
- Pre-populate client database before creating invoices
- Manage client information centrally (update details, add notes)
- Reuse client data across multiple invoices
- Track client history and total revenue per client

**Constraints:**
- Must follow existing patterns from invoice management
- Use custom Dialog component (not Radix UI due to ref composition issues)
- Follow Stitch design system (dark theme, blue primary #2b8cee)
- Maintain RLS policies on `clients` table

**Stakeholders:**
- Primary: Freelancers managing multiple recurring clients
- Secondary: Small business owners with client databases

## Goals / Non-Goals

**Goals:**
- Complete CRUD operations for clients (create, read, update, delete)
- Responsive list UI (table on desktop, cards on mobile)
- Search by name/email with instant filtering
- Pagination (20 items per page)
- Form validation with Zod schemas
- Reusable ClientForm component for add/edit operations
- Integration with existing invoice creation flow (client auto-fill)
- Follow existing architecture patterns (server actions, Zustand store)

**Non-Goals:**
- Client import/export functionality (future feature)
- Client categorization/tags (future feature)
- Bulk operations (future feature)
- Client portal or client-facing features
- Advanced analytics per client (covered by dashboard top_clients view)

## Decisions

### 1. Component Architecture: Reuse Invoice Patterns

**Decision:** Mirror the invoice management component structure:
- `ClientList` (main container) → like `InvoiceList`
- `ClientTable` (desktop) → like `InvoiceTable`
- `ClientCard` (mobile) → like `InvoiceCard`
- `ClientActionsMenu` (dropdown) → like `InvoiceActionsMenu`
- `AddEditClientDialog` → like custom dialog pattern

**Rationale:**
- Consistent UX across the app
- Reuse existing custom components (no Radix Slot issues)
- Faster implementation with proven patterns
- Easier maintenance and onboarding

**Alternatives Considered:**
- Single modal with tabs: Rejected - doesn't scale well for large client lists
- Inline editing: Rejected - complex validation, poor mobile UX

### 2. State Management: Enhanced Zustand Store

**Decision:** Extend `useClientStore` with:
- Pagination state (currentPage, pageSize, totalClients)
- Search state (searchQuery, debounced search)
- Filter state (future: by company, tags)
- Persist clients cache to localStorage

**Rationale:**
- Consistent with invoice-store pattern
- Centralized state for all client operations
- Offline-friendly with localStorage persistence
- Reduces API calls with caching

**Alternatives Considered:**
- React Query: Rejected - adds dependency, overkill for simple CRUD
- Context API: Rejected - harder to manage async operations

### 3. Server Actions Pattern

**Decision:** Use server actions for all mutations:
- `createClientAction(formData)` → create client
- `updateClientAction(id, formData)` → update client
- `deleteClientAction(id)` → delete client
- `getClientsAction(filters)` → fetch with pagination/search

**Rationale:**
- Follows existing invoice actions pattern
- Server-side validation and error handling
- Automatic revalidation with optimistic updates
- Type-safe with Zod schemas

**Alternatives Considered:**
- API routes: Rejected - more boilerplate, server actions are simpler
- Client-side direct Supabase calls: Rejected - violates security-first principle

### 4. Form Validation: Zod + React Hook Form

**Decision:** Use Zod schema validation with React Hook Form:
- Shared schema for create/update operations
- Reusable ClientForm component
- Real-time validation feedback
- Accessible error messages

**Schema:**
```typescript
const clientFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  company: z.string().optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  taxId: z.string().optional().or(z.literal('')),
  notes: z.string().optional().or(z.literal('')),
})
```

**Rationale:**
- Type-safe validation
- Reusable across add/edit forms
- Consistent with invoice form validation
- Good accessibility support

### 5. Custom Dialog Component

**Decision:** Use custom `custom-dialog.tsx` component (not Radix UI):
- Avoids Slot/asChild ref composition issues
- Simpler implementation for basic modal
- Consistent with invoice-form patterns

**Rationale:**
- Proven to work without infinite loops
- Lightweight for simple use case
- Full control over behavior

### 6. Client Deletion Strategy

**Decision:** Soft delete with confirmation dialog:
- Show warning if client has associated invoices
- Allow deletion but preserve invoice history
- Add `deletedAt` timestamp to clients table
- Filter out deleted clients by default

**Rationale:**
- Prevents orphaned invoice records
- Allows undo within grace period
- Maintains data integrity

**Alternatives Considered:**
- Hard delete with cascade: Rejected - loses historical data
- Prevent deletion if has invoices: Rejected - too restrictive

## Risks / Trade-offs

### Risk 1: Client Deletion with Associated Invoices

**Risk:** Deleting a client that has invoices could break invoice display or create orphaned records.

**Mitigation:**
- Show warning dialog listing affected invoices
- Use soft delete (set `deletedAt` timestamp)
- Keep client data for historical invoices
- Add database constraint: `ON DELETE SET NULL` for `client_id` in invoices

### Risk 2: Duplicate Client Entries

**Risk:** Users might create duplicate clients with slight name variations.

**Mitigation:**
- Add debounced search before "Add New Client"
- Show potential duplicates during creation
- Future: Add duplicate detection algorithm

### Risk 3: Performance with Large Client Lists

**Risk:** Pagination + search could be slow with thousands of clients.

**Mitigation:**
- Server-side pagination (20 items per page)
- Debounced search (300ms delay)
- Database indexes on `name`, `email`, `company`
- Future: Add virtualization for large lists

### Risk 4: RLS Policy Conflicts

**Risk:** Custom views or queries might bypass RLS policies.

**Mitigation:**
- All queries use `createClient()` with proper auth
- Test RLS policies thoroughly
- Use `security_invoker = true` for any views
- Audit logs for all client operations

## Migration Plan

### Phase 1: Database Preparation (Already Complete)
- [x] `clients` table exists in schema
- [x] RLS policies enabled
- [x] Indexes on `name`, `email`, `user_id`

### Phase 2: Backend Implementation
1. Create server actions (`src/actions/clients.ts`)
2. Enhance client store with pagination/search
3. Add Zod validation schemas

### Phase 3: Frontend Components
1. Create ClientForm component
2. Create AddEditClientDialog
3. Create ClientTable and ClientCard
4. Create ClientActionsMenu
5. Create ClientList container

### Phase 4: Page Integration
1. Update `/clients` page
2. Add navigation item to Sidebar
3. Connect all components

### Phase 5: Testing & Polish
1. Test all CRUD operations
2. Test responsive design
3. Test search and pagination
4. Add loading states and error handling
5. Accessibility audit

### Rollback Strategy
- No database migrations required (uses existing table)
- Simply remove `/clients` route and components
- Existing invoice client data unaffected

## Open Questions

1. **Should we allow merging duplicate clients?**
   - Defer to future release - requires complex invoice reassignment

2. **Should clients be shared across teams (future multi-tenant)?**
   - Out of scope for MVP - revisit in team collaboration feature

3. **Should we add client avatars/logos?**
   - Out of scope - requires storage bucket integration
   - Can be added later with existing receipts infrastructure
