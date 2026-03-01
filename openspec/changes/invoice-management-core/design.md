## Context

**Current State:**
- Dashboard feature complete (`build-dashboard` change archived) - users can view revenue metrics
- Authentication system in place - users can login/logout with email/password
- shadcn/ui components available - 40+ reusable UI components installed
- Supabase database configured with RLS policies on all tables
- No invoice management functionality exists yet - this is the core MVP feature

**Constraints:**
- Must follow Stitch design patterns (dark theme, blue #2b8cee primary, Inter font, 8px border radius)
- Must use Zustand for all form state management (per project architecture)
- Must use React Hook Form for form handling with Zod validation
- Must respect RLS policies - users can only access their own invoices
- Must work with Next.js 15 App Router (Server Components by default)
- Performance: Invoice form should save within 1 second, list should load within 2 seconds

**Stakeholders:**
- End users: Freelancers needing to create invoices quickly (target: 3-5 minutes vs 30-45 manual)
- Business: Invoice management is the core value proposition - critical for product success
- Developers: Need reusable patterns for future forms and CRUD operations

## Goals / Non-Goals

**Goals:**
1. Implement complete invoice CRUD operations (create, read, update, delete)
2. Build invoice creation form with real-time calculations (subtotal, tax, DP, total, balance)
3. Create invoice list view with filtering (status, date range, client), sorting, and pagination
4. Implement auto-increment invoice numbering (INV-YYYY-NNN format)
5. Build status management workflow (Draft → Pending → Paid → Overdue)
6. Create Zustand stores for invoice state and form state
7. Implement Server Actions for invoice mutations
8. Add client auto-fill from existing client database
9. Ensure responsive design (mobile, tablet, desktop)
10. Add comprehensive validation with Zod schemas

**Non-Goals:**
1. PDF generation - defer to `invoice-pdf-generation` change (Sprint 9-10)
2. Payment proof upload - defer to `payment-proof-upload` change (Sprint 7-8)
3. Recurring invoices - defer to Phase 2 (future enhancement)
4. Invoice templates/themes - defer to Pro tier
5. Multi-currency support - defer to Phase 2
6. Email sending to clients - defer to Phase 2
7. Client portal for viewing invoices - out of scope (clients don't need access)

## Decisions

### Decision 1: Form State Management - Zustand + React Hook Form

**Decision:** Use Zustand with `persist` middleware for invoice form state, integrated with React Hook Form.

**Rationale:**
- Project architecture mandates Zustand for all form state
- React Hook Form provides excellent validation and error handling
- `persist` middleware allows draft recovery if user closes browser
- Centralized state enables auto-save functionality
- Consistent with dashboard implementation pattern

**Implementation:**
```typescript
// src/stores/invoice-form-store.ts
interface InvoiceFormState {
  currentStep: number
  formData: InvoiceFormData
  errors: FieldErrors
  isDirty: boolean
  setFormData: (data: Partial<InvoiceFormData>) => void
  validateStep: () => boolean
  resetForm: () => void
}

// Integration with React Hook Form
const { control, handleSubmit, formState } = useForm({
  resolver: zodResolver(invoiceSchema),
  defaultValues: useInvoiceFormStore((state) => state.formData)
})
```

**Alternatives Considered:**
- React Hook Form only: Rejected - doesn't provide persistence, global state
- Zustand only: Rejected - React Hook Form has better validation ecosystem
- Context API: Rejected - more boilerplate, performance issues with frequent updates

---

### Decision 2: Multi-Step Form Pattern

**Decision:** Implement invoice creation as a 3-step wizard form.

**Steps:**
1. **Invoice Details** - Invoice number (auto), dates, client selection, payment terms
2. **Line Items** - Add/remove items, quantities, rates, descriptions
3. **Review & Save** - Summary, calculations preview, final validation, submit

**Rationale:**
- Reduces cognitive load (progressive disclosure)
- Better mobile UX (smaller forms per screen)
- Easier validation (validate per step)
- Users can focus on one section at a time
- Matches Stitch design pattern for complex forms

**Implementation:**
```typescript
const steps = [
  { id: 1, title: 'Invoice Details', component: InvoiceDetailsStep },
  { id: 2, title: 'Line Items', component: LineItemsStep },
  { id: 3, title: 'Review', component: ReviewStep }
]
```

**Alternatives Considered:**
- Single long form: Rejected - overwhelming, poor mobile UX
- Accordion form: Rejected - still shows all fields, less focus
- Modal form: Rejected - not enough space for complex invoice data

---

### Decision 3: Real-Time Calculation Strategy

**Decision:** Use derived state in Zustand store for all calculations.

**Calculations:**
- Subtotal = SUM(items.quantity × items.rate)
- Tax Amount = Subtotal × taxRate
- DP Amount = (Subtotal + Tax) × dpPercentage OR fixed amount
- Total = Subtotal + Tax - DP
- Balance Due = Total - payments

**Rationale:**
- Calculations are pure functions of form data
- No need to store calculated values in database (can be derived)
- Always consistent - no stale calculation state
- Computed on-the-fly with useMemo for performance
- Can display in multiple places without duplication

**Implementation:**
```typescript
// In store or component
const calculations = useMemo(() => {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  const taxAmount = subtotal * (taxRate / 100)
  const dpAmount = useDpPercentage ? (subtotal + taxAmount) * (dpPercentage / 100) : dpFixedAmount
  const total = subtotal + taxAmount - dpAmount
  return { subtotal, taxAmount, dpAmount, total }
}, [items, taxRate, dpPercentage, dpFixedAmount, useDpPercentage])
```

**Alternatives Considered:**
- Database triggers: Rejected - adds complexity, calculations needed in UI anyway
- Store calculated values: Rejected - risk of inconsistency, wasted storage
- Server-side only: Rejected - users need instant feedback while typing

---

### Decision 4: Invoice Number Generation

**Decision:** Auto-generate invoice numbers using pattern INV-YYYY-NNN.

**Format:** `INV-2026-001`, `INV-2026-002`, etc.

**Implementation:**
```typescript
// Server Action for creating invoice
async function createInvoice(data: InvoiceData) {
  const year = new Date().getFullYear()
  const lastInvoice = await db.invoices.findFirst({
    where: { userId, invoiceNumber: { startsWith: `INV-${year}-` } },
    orderBy: { invoiceNumber: 'desc' }
  })
  const nextNumber = lastInvoice ? parseInt(lastInvoice.invoiceNumber.split('-')[2]) + 1 : 1
  const invoiceNumber = `INV-${year}-${String(nextNumber).padStart(3, '0')}`
  // ... create invoice
}
```

**Rationale:**
- Sequential numbers are expected for invoices (professional, legal compliance)
- Year prefix makes it easy to filter by year
- Zero-padded for proper sorting
- Auto-generation prevents user errors

**Alternatives Considered:**
- UUID: Rejected - not user-friendly, doesn't look professional
- User-entered: Rejected - prone to duplicates, errors
- Timestamp-based: Rejected - not sequential, confusing

---

### Decision 5: Status Workflow Design

**Decision:** Implement 4-state workflow with business rules.

**States:**
- **Draft** - Invoice being created, not sent to client
- **Pending** - Sent to client, awaiting payment
- **Paid** - Payment received and confirmed
- **Overdue** - Past due date without payment

**Transition Rules:**
```
Draft → Pending (when sent to client)
Draft → Deleted (can delete drafts)
Pending → Paid (when payment received)
Pending → Overdue (auto, when past due date)
Overdue → Paid (when payment received)
Paid → (locked, no transitions allowed)
```

**Rationale:**
- Matches real-world invoice lifecycle
- Clear visual indicators for each status
- Prevents invalid state transitions
- Auto-overdue via cron job or daily check

**Implementation:**
```typescript
type InvoiceStatus = 'draft' | 'pending' | 'paid' | 'overdue'

const statusConfig: Record<InvoiceStatus, { label: string; color: string; icon: string }> = {
  draft: { label: 'Draft', color: 'gray', icon: '📝' },
  pending: { label: 'Pending', color: 'yellow', icon: '⏳' },
  paid: { label: 'Paid', color: 'green', icon: '✅' },
  overdue: { label: 'Overdue', color: 'red', icon: '⚠️' }
}
```

**Alternatives Considered:**
- Simpler 2-state (Paid/Unpaid): Rejected - doesn't capture draft vs sent
- More complex (7+ states): Rejected - overkill for freelancer use case

---

### Decision 6: API Route Structure

**Decision:** Use Server Actions for mutations, API routes for external access.

**Server Actions (Primary):**
```typescript
// src/actions/invoices.ts
'use server'
export async function createInvoiceAction(data: InvoiceFormData)
export async function updateInvoiceAction(id: string, data: Partial<InvoiceFormData>)
export async function deleteInvoiceAction(id: string)
export async function getInvoiceAction(id: string)
export async function getInvoicesAction(filters: InvoiceFilters)
```

**API Routes (For external/future use):**
```
GET    /api/v1/admin/invoices          - List invoices
POST   /api/v1/admin/invoices          - Create invoice
GET    /api/v1/admin/invoices/:id      - Get single invoice
PUT    /api/v1/admin/invoices/:id      - Update invoice
DELETE /api/v1/admin/invoices/:id/delete - Soft delete
```

**Rationale:**
- Server Actions are simpler for Next.js App Router
- No API overhead for same-origin requests
- Built-in form integration with React Hook Form
- API routes still available for webhooks, external integrations
- Follows project convention (base-handler.ts for API routes)

**Alternatives Considered:**
- API routes only: Rejected - more boilerplate, Server Actions are simpler
- tRPC: Rejected - adds dependency, overkill for this use case

---

### Decision 7: Database Query Optimization

**Decision:** Use Supabase client with proper indexes and RLS policies.

**Required Indexes:**
```sql
CREATE INDEX idx_invoices_user_id ON invoices(user_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_created_at ON invoices(created_at DESC);
CREATE INDEX idx_invoices_client_id ON invoices(client_id);
CREATE INDEX idx_invoices_due_date ON invoices(due_date);
```

**RLS Policy (existing, verify):**
```sql
CREATE POLICY "Users can only access their own invoices"
ON invoices FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

**Query Pattern:**
```typescript
const { data: invoices } = await supabase
  .from('invoices')
  .select(`
    *,
    clients (
      id,
      name,
      email
    )
  `)
  .eq('user_id', userId)
  .order('created_at', { ascending: false })
  .range(start, end) // pagination
```

**Rationale:**
- Supabase client is already configured
- RLS ensures security at database level
- Indexes optimize common query patterns
- Select query prevents over-fetching

**Alternatives Considered:**
- Edge Functions: Rejected - adds latency, not needed for simple CRUD
- Materialized views: Rejected - overkill, real-time data is fine

---

### Decision 8: Component Architecture

**Decision:** Modular component structure with clear responsibilities.

**Component Tree:**
```
src/components/invoices/
├── invoice-form/
│   ├── invoice-form.tsx (main container)
│   ├── invoice-details-step.tsx
│   ├── line-items-step.tsx
│   ├── review-step.tsx
│   ├── invoice-items-array.tsx (reusable)
│   └── invoice-calculations.tsx (summary)
├── invoice-list/
│   ├── invoice-list.tsx (main container)
│   ├── invoice-table.tsx
│   ├── invoice-card.tsx (mobile)
│   ├── invoice-filters.tsx
│   └── invoice-pagination.tsx
├── invoice-detail/
│   ├── invoice-detail.tsx
│   └── invoice-actions.tsx
└── shared/
    ├── invoice-status-badge.tsx
    └── invoice-number-display.tsx
```

**Rationale:**
- Single Responsibility Principle - each component does one thing
- Reusable components (invoice-items-array used in create/edit)
- Easy to test individual components
- Matches project component structure conventions

---

## Risks / Trade-offs

### Risk 1: Form Complexity Overwhelming Users

**Risk:** Multi-step form with many fields may still feel complex for new users.

**Mitigation:**
- Add tooltips explaining each field
- Provide sample data for first-time users
- Add "Quick Invoice" mode for repeat clients (future enhancement)
- Progressive disclosure - show advanced fields only when needed

---

### Risk 2: Draft Loss on Browser Close

**Risk:** Users may lose work if browser crashes before save.

**Mitigation:**
- Zustand `persist` middleware saves to localStorage
- Auto-save every 30 seconds while editing
- "Recover draft?" prompt on form load if draft exists
- Clear visual indicator when draft is saved

---

### Risk 3: Calculation Discrepancies

**Risk:** Client-side calculations may differ from database due to rounding.

**Mitigation:**
- Use consistent rounding (2 decimal places) everywhere
- Store both line item totals and invoice total for audit
- Display "calculated" vs "adjusted" amounts if manual override
- Database trigger to recalculate on save (source of truth)

---

### Risk 4: Performance with Large Invoice Lists

**Risk:** Invoice list may be slow with 1000+ invoices.

**Mitigation:**
- Implement pagination (20 items per page)
- Add filtering by date range, status, client
- Virtual scrolling for table (if needed)
- Database indexes on filter columns
- Consider infinite scroll for better UX

---

### Risk 5: Status Auto-Transition Complexity

**Risk:** Auto-marking invoices as overdue requires background job.

**Mitigation:**
- For MVP: Check overdue status on page load (lazy)
- Mark invoices overdue when viewed past due date
- Future: Supabase cron job or Edge Function scheduled task
- Document behavior to users ("overdue status updates on view")

---

## Migration Plan

### Step 1: Create Zustand Stores
```bash
# Create store files
touch src/stores/invoice-store.ts
touch src/stores/invoice-form-store.ts
```

### Step 2: Create Zod Schemas
```bash
# Create validation schemas
touch src/lib/validations/invoice.ts
```

### Step 3: Create Server Actions
```bash
# Create actions
touch src/actions/invoices.ts
```

### Step 4: Create Components
```bash
# Create component directories
mkdir -p src/components/invoices/invoice-form
mkdir -p src/components/invoices/invoice-list
mkdir -p src/components/invoices/invoice-detail
mkdir -p src/components/invoices/shared
```

### Step 5: Create Pages
```bash
# Already exists from Next.js scaffold
# src/app/(dashboard)/invoices/page.tsx (list)
# src/app/(dashboard)/invoices/new/page.tsx (create)
# src/app/(dashboard)/invoices/[id]/page.tsx (detail)
# src/app/(dashboard)/invoices/[id]/edit/page.tsx (edit)
```

### Step 6: Add Database Indexes
```sql
-- Run in Supabase SQL Editor
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_invoices_client_id ON invoices(client_id);
```

### Step 7: Test and Deploy
- Test invoice creation flow end-to-end
- Test invoice list with filters
- Test responsive design on mobile
- Verify RLS policies prevent cross-user access
- Run build: `npm run build`
- Deploy to Vercel

---

## Rollback Strategy

If issues arise:

1. **Revert code changes:**
   ```bash
   git checkout .
   ```

2. **Remove new components:**
   ```bash
   rm -rf src/components/invoices/
   rm src/stores/invoice-store.ts
   rm src/stores/invoice-form-store.ts
   rm src/actions/invoices.ts
   rm src/lib/validations/invoice.ts
   ```

3. **Restore from git:**
   ```bash
   git reset --hard HEAD
   ```

4. **Database changes are safe:**
   - Indexes can remain (improve performance)
   - No schema changes required
   - RLS policies already exist

---

## Open Questions

1. **Should we support invoice duplication?**
   - Pro: Quick re-order for repeat clients
   - Con: Adds complexity to invoice list actions
   - **Decision:** Defer to Phase 2 (after MVP)

2. **Should we allow partial payments?**
   - Pro: Realistic for installment payments
   - Con: More complex calculation and tracking
   - **Decision:** Support in database schema, implement in Phase 2

3. **Should we add invoice notes/terms field?**
   - Pro: Professional, clarifies payment expectations
   - Con: More fields to fill
   - **Decision:** Include as optional field in MVP

4. **Should we auto-save drafts or manual save?**
   - Pro auto-save: No data loss, seamless UX
   - Con auto-save: May save incomplete data
   - **Decision:** Auto-save with manual override, clear save indicator

5. **Should we support invoice numbering customization?**
   - Pro: Businesses have different numbering preferences
   - Con: Adds settings complexity
   - **Decision:** Fixed format for MVP, customizable in Pro tier
