## Context

The Invoice Generator App currently manages invoices and clients but lacks payment tracking capabilities. Freelancers need to record when payments are received, track payment methods, and maintain an audit trail for reconciliation and tax purposes.

The application uses:
- Next.js 15 with App Router and Server Components
- Supabase for PostgreSQL database, authentication, and storage
- Zustand for state management
- Zod for validation
- shadcn/ui for UI components
- Dark theme with blue (#2b8cee) as primary color

The `transactions` table schema has been defined with support for multiple payment methods, reference numbers, and notes.

## Goals / Non-Goals

**Goals:**
- Implement full CRUD operations for transactions linked to invoices
- Support multiple payment methods (bank_transfer, paypal, wise, cash, etc.)
- Display transaction history on invoice detail pages
- Create reusable transaction management components and hooks
- Implement Zustand store for transaction state management
- Add API routes following existing conventions (`/api/v1/admin/transactions/`)
- Ensure RLS policies protect transaction data

**Non-Goals:**
- Payment gateway integration (no real-time payment processing)
- Automated payment reconciliation
- Multi-currency support (single currency per transaction)
- Recurring payment automation
- Invoice payment reminders or notifications

## Decisions

### 1. Database Architecture

**Decision:** Create a dedicated `transactions` table with foreign keys to `invoices` and `users`

**Rationale:**
- Direct relationship ensures data integrity (CASCADE DELETE)
- User tracking enables audit trails
- Separation from invoices allows multiple payments per invoice
- Supports future features like partial payments

**Alternatives Considered:**
- Embedding payments in invoices table: Rejected due to normalization violations and limited flexibility
- Separate payment service: Over-engineering for MVP scope

### 2. State Management Pattern

**Decision:** Use Zustand store following existing patterns (e.g., invoice-store, client-store)

**Rationale:**
- Consistent with existing architecture
- Persist middleware enables offline-friendly caching
- Centralized state simplifies component logic
- Integrates well with React Hook Form for transaction forms

**Store Structure:**
```typescript
interface TransactionStore {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  // Actions
  fetchByInvoiceId: (invoiceId: string) => Promise<void>;
  create: (data: CreateTransactionInput) => Promise<void>;
  update: (id: string, data: UpdateTransactionInput) => Promise<void>;
  delete: (id: string) => Promise<void>;
  reset: () => void;
}
```

### 3. API Route Structure

**Decision:** Follow existing API conventions with `/api/v1/admin/transactions/`

**Routes:**
- `GET /api/v1/admin/transactions/` - List all (with invoice_id filter)
- `POST /api/v1/admin/transactions/` - Create transaction
- `GET /api/v1/admin/transactions/:id` - Get single transaction
- `PUT /api/v1/admin/transactions/:id` - Update transaction
- `DELETE /api/v1/admin/transactions/:id/delete` - Soft delete

**Rationale:**
- Consistent with existing invoice/clients API patterns
- Uses base-handler.ts for error handling and auth checks
- Admin prefix ensures authentication required

### 4. UI Component Strategy

**Decision:** Create reusable components in `src/components/shared/transactions/`

**Components:**
- `TransactionList.tsx` - DataTable showing transactions for an invoice
- `TransactionForm.tsx` - Form for adding/editing transactions
- `TransactionDetail.tsx` - View transaction details
- `PaymentMethodSelect.tsx` - Reusable payment method dropdown

**Rationale:**
- Reusable across invoice detail and potential future pages
- Follows shadcn/ui component patterns
- Separates concerns (list vs. form vs. detail)

### 5. Payment Method Configuration

**Decision:** Use extensible string enum with UI labels

**Implementation:**
```typescript
export const PAYMENT_METHODS = {
  bank_transfer: 'Bank Transfer',
  paypal: 'PayPal',
  wise: 'Wise',
  cash: 'Cash',
  check: 'Check',
  credit_card: 'Credit Card',
  other: 'Other',
} as const;
```

**Rationale:**
- Easy to extend with new methods
- Type-safe with TypeScript
- Consistent with existing pattern (e.g., invoice status enums)

### 6. Validation Strategy

**Decision:** Zod schemas in `src/lib/validations/transaction.ts`

**Schema:**
```typescript
const transactionSchema = z.object({
  invoice_id: z.string().uuid(),
  user_id: z.string().uuid(),
  amount: z.number().positive().max(999999.99),
  payment_method: z.enum(Object.keys(PAYMENT_METHODS) as [string, ...string[]]),
  payment_date: z.date(),
  reference_number: z.string().optional(),
  notes: z.string().optional(),
});
```

**Rationale:**
- Consistent with existing validation patterns
- Type inference for TypeScript types
- Reusable in forms and API routes

### 7. RLS Policies

**Decision:** Users can only access their own transactions

**Policies:**
- SELECT: `auth.uid() = user_id`
- INSERT: `auth.uid() = user_id`
- UPDATE: `auth.uid() = user_id`
- DELETE: `auth.uid() = user_id`

**Rationale:**
- Follows existing security pattern
- Prevents cross-user data access
- Enforced at database level

## Risks / Trade-offs

### Risk: Multiple Transactions Per Invoice Complexity

**Risk:** Allowing multiple payments per invoice adds complexity to invoice balance calculations.

**Mitigation:**
- Create database view or trigger to calculate total paid amount
- Add computed `amount_paid` field to invoice responses
- Document behavior clearly in UI (show payment breakdown)

### Risk: Currency Mismatch

**Risk:** Transactions recorded in different currency than invoice.

**Mitigation:**
- For MVP: Single currency per transaction (same as invoice)
- Future: Add currency field and conversion rate tracking
- Validate currency matches invoice on creation

### Risk: Duplicate Payment Recording

**Risk:** Users may accidentally record same payment twice.

**Mitigation:**
- UI shows existing transactions prominently before adding new one
- Add warning if transaction amount + reference matches existing
- Audit log tracks all create operations

### Trade-off: No Real-Time Payment Verification

**Trade-off:** Manual transaction entry vs. automated payment gateway integration.

**Rationale:**
- MVP focuses on manual recording (bank transfers, cash, etc.)
- Gateway integration adds significant complexity (Stripe, PayPal APIs)
- Manual approach works for all payment methods immediately
- Can add automation in future iteration

### Trade-off: Soft Delete vs. Hard Delete

**Trade-off:** Using soft delete (`deleted_at` column) for audit trail vs. permanent deletion.

**Rationale:**
- Financial records require audit trail
- Compliance and tax documentation needs
- Soft delete allows recovery of accidental deletions
- Minimal storage overhead

## Migration Plan

### Database Migration Steps

1. **Create transactions table:**
   ```sql
   CREATE TABLE transactions (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE NOT NULL,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
     amount DECIMAL(12,2) NOT NULL,
     payment_method TEXT,
     payment_date TIMESTAMP WITH TIME ZONE NOT NULL,
     reference_number TEXT,
     notes TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     deleted_at TIMESTAMP WITH TIME ZONE
   );
   ```

2. **Add RLS policies:**
   ```sql
   ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
   
   CREATE POLICY "Users can view own transactions"
     ON transactions FOR SELECT
     USING (auth.uid() = user_id);
   
   CREATE POLICY "Users can insert own transactions"
     ON transactions FOR INSERT
     WITH CHECK (auth.uid() = user_id);
   
   CREATE POLICY "Users can update own transactions"
     ON transactions FOR UPDATE
     USING (auth.uid() = user_id);
   
   CREATE POLICY "Users can delete own transactions"
     ON transactions FOR DELETE
     USING (auth.uid() = user_id);
   ```

3. **Add indexes for performance:**
   ```sql
   CREATE INDEX idx_transactions_invoice_id ON transactions(invoice_id);
   CREATE INDEX idx_transactions_user_id ON transactions(user_id);
   CREATE INDEX idx_transactions_payment_date ON transactions(payment_date);
   ```

### Rollback Strategy

- Keep old code deployed until migration verified
- Migration is additive (new table) - no breaking changes
- Rollback: Drop table and revert code changes
- Test migration on staging environment first

## Open Questions

1. **Should transactions support partial payments?** 
   - Current design allows multiple transactions per invoice (yes)
   - Need UI to show remaining balance clearly

2. **Should we add transaction status (pending, completed, failed)?**
   - Current design assumes all recorded transactions are completed
   - Future: Add status field for pending payments

3. **Should we attach receipt images to transactions?**
   - Current design has `notes` field only
   - Future: Add Supabase Storage bucket for receipt uploads

4. **Should we auto-calculate invoice `paid_amount` field?**
   - Current: Query transactions sum on-demand
   - Alternative: Database trigger to update invoice on transaction change
