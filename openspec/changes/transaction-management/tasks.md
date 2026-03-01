## 1. Database Setup

- [ ] 1.1 Create transactions table migration with all columns (id, invoice_id, user_id, amount, payment_method, payment_date, reference_number, notes, timestamps, deleted_at)
- [ ] 1.2 Add foreign key constraints (invoice_id → invoices, user_id → users with CASCADE DELETE)
- [ ] 1.3 Create indexes on invoice_id, user_id, and payment_date for performance
- [ ] 1.4 Enable RLS on transactions table
- [ ] 1.5 Create RLS policies for SELECT, INSERT, UPDATE, DELETE (auth.uid() = user_id)
- [ ] 1.6 Run migration and verify table structure in Supabase

## 2. Validation Layer

- [x] 2.1 Create Zod schema for transaction validation in src/lib/validations/transaction.ts
- [x] 2.2 Define PAYMENT_METHODS enum with all supported methods (bank_transfer, paypal, wise, cash, check, credit_card, other)
- [x] 2.3 Create TypeScript types inferred from Zod schemas (Transaction, CreateTransactionInput, UpdateTransactionInput)
- [x] 2.4 Add amount validation (positive, max 999999.99, 2 decimal places)
- [x] 2.5 Export validation utilities for reuse in forms and API routes

## 3. API Routes

- [x] 3.1 Create API route handler structure at src/app/api/v1/admin/transactions/
- [x] 3.2 Implement GET /api/v1/admin/transactions/ (list with invoice_id filter support)
- [x] 3.3 Implement POST /api/v1/admin/transactions/ (create transaction)
- [x] 3.4 Implement GET /api/v1/admin/transactions/[id] (get single transaction)
- [x] 3.5 Implement PUT /api/v1/admin/transactions/[id] (update transaction)
- [x] 3.6 Implement DELETE /api/v1/admin/transactions/[id]/delete (soft delete)
- [x] 3.7 Use base-handler.ts for consistent error handling and auth checks
- [ ] 3.8 Add API tests for all endpoints

## 4. State Management (Zustand)

- [x] 4.1 Create transaction store at src/stores/transaction-store.ts
- [x] 4.2 Define store state (transactions array, loading, error)
- [x] 4.3 Implement fetchByInvoiceId action
- [x] 4.4 Implement create action
- [x] 4.5 Implement update action
- [x] 4.6 Implement delete action
- [x] 4.7 Implement reset action
- [x] 4.8 Add persist middleware for localStorage caching
- [ ] 4.9 Test store actions in isolation

## 5. UI Components - Transaction List

- [x] 5.1 Create TransactionList component at src/components/shared/transactions/TransactionList.tsx
- [x] 5.2 Implement DataTable with columns: Payment Date, Amount, Payment Method, Reference, Actions
- [x] 5.3 Add sorting by payment_date (descending default)
- [x] 5.4 Implement pagination (10, 20, 50, 100 per page)
- [x] 5.5 Add filter controls (date range, payment method, amount range)
- [x] 5.6 Add search functionality (reference number, notes)
- [x] 5.7 Display total paid amount and remaining balance summary
- [x] 5.8 Handle empty state (no transactions message)
- [x] 5.9 Ensure dark theme compatibility with Stitch design patterns

## 6. UI Components - Transaction Form

- [x] 6.1 Create TransactionForm component at src/components/shared/transactions/TransactionForm.tsx
- [x] 6.2 Integrate React Hook Form with Zustand for form state
- [x] 6.3 Create PaymentMethodSelect dropdown component
- [x] 6.4 Add amount input with currency formatting
- [x] 6.5 Add payment date picker
- [x] 6.6 Add reference number input (optional)
- [x] 6.7 Add notes textarea (optional)
- [x] 6.8 Implement form validation with Zod schema
- [x] 6.9 Display validation errors inline
- [x] 6.10 Add success/error toast notifications

## 7. UI Components - Transaction Detail

- [x] 7.1 Create TransactionDetail component at src/components/shared/transactions/TransactionDetail.tsx
- [x] 7.2 Display full transaction metadata
- [x] 7.3 Add edit button to open TransactionForm in edit mode
- [x] 7.4 Add delete button with confirmation dialog
- [x] 7.5 Format amounts with currency symbol
- [x] 7.6 Format dates in user's locale

## 8. Invoice Integration

- [x] 8.1 Update invoice detail page to include TransactionList section
- [x] 8.2 Add "Record Payment" button to invoice detail page
- [x] 8.3 Display payment summary (total paid, remaining balance, fully paid badge)
- [x] 8.4 Update invoice store to include transaction fetching
- [ ] 8.5 Add transaction count to invoice list view (optional)

## 9. Export Functionality

- [x] 9.1 Create CSV export utility for transaction history
- [x] 9.2 Add "Export to CSV" button to TransactionList
- [x] 9.3 Include summary data in export (total paid, invoice total, remaining)
- [x] 9.4 Respect active filters when exporting
- [ ] 9.5 Test export with large datasets

## 10. Audit Logging

- [ ] 10.1 Add audit log entries for transaction create, update, delete operations
- [ ] 10.2 Log transaction history views with filter criteria
- [ ] 10.3 Include user_id and timestamp in all audit entries

## 11. Testing

- [ ] 11.1 Write unit tests for validation schemas
- [ ] 11.2 Write unit tests for Zustand store actions
- [ ] 11.3 Write integration tests for API routes
- [ ] 11.4 Write E2E tests for transaction CRUD flows (Playwright)
- [ ] 11.5 Test RLS policies (verify users can't access other users' transactions)
- [ ] 11.6 Test responsive design on mobile devices

## 12. Documentation

- [ ] 12.1 Update BRD with transaction management feature documentation
- [ ] 12.2 Add API documentation for transaction endpoints
- [ ] 12.3 Create user guide for recording payments
- [ ] 12.4 Document payment methods configuration
- [ ] 12.5 Add migration guide for existing users

## 13. Final Verification

- [x] 13.1 Run type-check (tsc --noEmit)
- [ ] 13.2 Run ESLint and fix all issues
- [ ] 13.3 Run test suite and ensure all tests pass
- [ ] 13.4 Test in staging environment with production-like data
- [ ] 13.5 Verify dark theme UI consistency
- [ ] 13.6 Performance test with 100+ transactions per invoice
- [ ] 13.7 Archive the change with /opsx:archive
