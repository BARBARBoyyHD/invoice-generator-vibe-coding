## 1. Foundation - Zod Schemas and Types

- [x] 1.1 Create `src/lib/validations/invoice.ts` with Zod schemas
- [x] 1.2 Define InvoiceFormData schema with all fields (client, items, tax, DP, dates)
- [x] 1.3 Define InvoiceItem schema (description, quantity, rate)
- [x] 1.4 Define InvoiceStatus enum type (draft, pending, paid, overdue)
- [x] 1.5 Define InvoiceFilters schema for list filtering
- [x] 1.6 Export TypeScript types from Zod schemas using `z.infer`

---

## 2. State Management - Zustand Stores

- [x] 2.1 Create `src/stores/invoice-store.ts` for invoice list/cache
- [x] 2.2 Define InvoiceState interface (invoices, selectedInvoice, isLoading, error)
- [x] 2.3 Implement fetchInvoices action with filters
- [x] 2.4 Implement selectInvoice action
- [x] 2.5 Implement addInvoice, updateInvoice, removeInvoice actions
- [x] 2.6 Add persist middleware for caching
- [x] 2.7 Create `src/stores/invoice-form-store.ts` for form state
- [x] 2.8 Define InvoiceFormState interface (currentStep, formData, errors, isDirty)
- [x] 2.9 Implement setFormData, validateStep, resetForm actions
- [x] 2.10 Implement persist middleware for draft recovery (7 days)

---

## 3. Server Actions - Invoice Mutations

- [x] 3.1 Create `src/actions/invoices.ts`
- [x] 3.2 Implement `createInvoiceAction` Server Action
- [x] 3.3 Add invoice number generation logic (INV-YYYY-NNN)
- [x] 3.4 Implement `updateInvoiceAction` with status-based restrictions
- [x] 3.5 Implement `deleteInvoiceAction` (soft delete)
- [x] 3.6 Implement `getInvoiceAction` for single invoice
- [x] 3.7 Implement `getInvoicesAction` with pagination and filters
- [x] 3.8 Add authentication checks using `auth-required.ts` utility
- [x] 3.9 Add error handling with standardized response format
- [x] 3.10 Add audit logging for all mutations

---

## 4. Shared Components - Invoice UI Building Blocks

- [x] 4.1 Create `src/components/invoices/shared/invoice-status-badge.tsx`
- [x] 4.2 Implement status color coding (gray=draft, yellow=pending, green=paid, red=overdue)
- [x] 4.3 Add status icons to badges
- [x] 4.4 Create `src/components/invoices/shared/invoice-number-display.tsx`
- [x] 4.5 Create `src/components/invoices/shared/invoice-actions-menu.tsx`
- [x] 4.6 Implement context-aware actions based on status
- [x] 4.7 Create `src/components/invoices/shared/invoice-calculations.tsx`
- [x] 4.8 Display subtotal, tax, DP, total, balance breakdown

---

## 5. Invoice Form - Step 1: Invoice Details

- [x] 5.1 Create `src/components/invoices/invoice-form/invoice-details-step.tsx`
- [x] 5.2 Add invoice number preview (read-only, auto-generated)
- [x] 5.3 Add invoice date picker with default to today
- [x] 5.4 Add due date picker with validation (must be after invoice date)
- [x] 5.5 Add client selection dropdown with existing clients
- [x] 5.6 Add "Create New Client" button with modal
- [x] 5.7 Implement client auto-fill when selected
- [x] 5.8 Add payment terms field (text area)
- [x] 5.9 Add notes/terms field
- [x] 5.10 Implement step validation logic

---

## 6. Invoice Form - Step 2: Line Items

- [x] 6.1 Create `src/components/invoices/invoice-form/line-items-step.tsx`
- [x] 6.2 Create `src/components/invoices/invoice-form/invoice-items-array.tsx`
- [x] 6.3 Implement dynamic add/remove line items
- [x] 6.4 Add line item fields: description, quantity, rate
- [x] 6.5 Add line total calculation display
- [ ] 6.6 Implement drag-and-drop reordering (optional)
- [x] 6.7 Add "Add Item" button with animation
- [x] 6.8 Enforce minimum 1 line item
- [x] 6.9 Implement step validation logic

---

## 7. Invoice Form - Step 3: Review & Save

- [x] 7.1 Create `src/components/invoices/invoice-form/review-step.tsx`
- [x] 7.2 Display invoice summary (all fields read-only)
- [x] 7.3 Show calculations breakdown prominently
- [x] 7.4 Display client information summary
- [x] 7.5 Show line items table
- [x] 7.6 Add "Back to Edit" button
- [x] 7.7 Add "Save Invoice" submit button
- [x] 7.8 Implement final validation before submit

---

## 8. Invoice Form - Main Container

- [x] 8.1 Create `src/components/invoices/invoice-form/invoice-form.tsx`
- [x] 8.2 Implement multi-step wizard state management
- [x] 8.3 Add progress indicator (Step 1 of 3, etc.)
- [x] 8.4 Add navigation buttons (Back/Next/Submit)
- [x] 8.5 Integrate with React Hook Form
- [x] 8.6 Connect to invoice-form-store
- [x] 8.7 Implement auto-save (every 30 seconds)
- [x] 8.8 Add draft recovery prompt on mount
- [x] 8.9 Add loading state during save
- [x] 8.10 Add success/error toast notifications
- [x] 8.11 Redirect to invoice detail on success

---

## 9. Invoice List - Table and Card Views

- [x] 9.1 Create `src/components/invoices/invoice-list/invoice-list.tsx` (main container)
- [x] 9.2 Create `src/components/invoices/invoice-list/invoice-table.tsx` (desktop)
- [x] 9.3 Create `src/components/invoices/invoice-list/invoice-card.tsx` (mobile)
- [x] 9.4 Implement responsive grid layout
- [x] 9.5 Add skeleton loading states
- [x] 9.6 Add empty state with "Create First Invoice" CTA
- [x] 9.7 Display invoice data: number, client, amount, status, date
- [x] 9.8 Add action buttons per invoice (View, Edit, Delete)

---

## 10. Invoice List - Filters and Search

- [x] 10.1 Create `src/components/invoices/invoice-list/invoice-filters.tsx`
- [x] 10.2 Add status filter dropdown (multi-select)
- [x] 10.3 Add date range filter with presets
- [x] 10.4 Add client filter dropdown
- [x] 10.5 Add text search input
- [x] 10.6 Implement "Clear Filters" button
- [ ] 10.7 Sync filters with URL query params
- [x] 10.8 Connect to invoice-store fetchInvoices action

---

## 11. Invoice List - Pagination and Sorting

- [x] 11.1 Create `src/components/invoices/invoice-list/invoice-pagination.tsx`
- [x] 11.2 Implement page size selector (20, 50, 100)
- [x] 11.3 Add previous/next page buttons
- [x] 11.4 Add page number buttons with ellipsis
- [ ] 11.5 Implement column sorting in table
- [ ] 11.6 Add sort direction indicators (↑/↓)
- [ ] 11.7 Sync pagination and sort with URL query params

---

## 12. Invoice Detail Page

- [x] 12.1 Create `src/app/(dashboard)/invoices/[id]/page.tsx`
- [x] 12.2 Fetch invoice data with Server Component
- [x] 12.3 Display full invoice details (read-only view)
- [x] 12.4 Show client information section
- [x] 12.5 Show line items table with totals
- [ ] 12.6 Show payment history (if any)
- [x] 12.7 Add action buttons based on status (Edit, Delete, Download, Mark as Paid)
- [x] 12.8 Add "Back to List" button
- [x] 12.9 Handle not found state (404)
- [x] 12.10 Handle unauthorized access (RLS violation)

---

## 13. Invoice Edit Page

- [x] 13.1 Create `src/app/(dashboard)/invoices/[id]/edit/page.tsx`
- [x] 13.2 Load existing invoice data into form
- [x] 13.3 Reuse invoice-form component with edit mode
- [x] 13.4 Implement status-based field restrictions
- [x] 13.5 Show "Editing locked invoice" warning if paid
- [x] 13.6 Update invoice on save (not create)
- [x] 13.7 Add cancel button to return to detail

---

## 14. Pages and Routes

- [x] 14.1 Create `src/app/(dashboard)/invoices/page.tsx` (list page)
- [x] 14.2 Create `src/app/(dashboard)/invoices/new/page.tsx` (create page)
- [ ] 14.3 Verify dynamic routes `[id]`, `[id]/edit` work correctly
- [x] 14.4 Add loading.tsx for invoice routes
- [x] 14.5 Add error.tsx for invoice routes
- [ ] 14.6 Update sidebar navigation with invoice links

---

## 15. Database Indexes and Optimization

- [x] 15.1 Create SQL migration file for indexes
- [x] 15.2 Add index on `user_id` column
- [x] 15.3 Add index on `status` column
- [x] 15.4 Add index on `created_at DESC`
- [x] 15.5 Add index on `client_id`
- [x] 15.6 Add index on `due_date`
- [ ] 15.7 Run migration in Supabase SQL Editor
- [ ] 15.8 Verify RLS policies are in place
- [ ] 15.9 Test query performance with EXPLAIN ANALYZE

---

## 16. Hooks and Utilities

- [x] 16.1 Create `src/hooks/use-invoice.ts` hook
- [x] 16.2 Wrap store actions with error handling
- [x] 16.3 Add loading state management
- [x] 16.4 Create `src/lib/utils/invoice-calculator.ts`
- [x] 16.5 Implement pure calculation functions (subtotal, tax, DP, total)
- [x] 16.6 Add currency formatting utility
- [x] 16.7 Add date formatting utility
- [x] 16.8 Create invoice number generator utility

---

## 17. Responsive Design and Testing

- [ ] 17.1 Test invoice form on desktop (>1024px)
- [ ] 17.2 Test invoice form on tablet (640-1024px)
- [ ] 17.3 Test invoice form on mobile (<640px)
- [ ] 17.4 Fix layout issues on all breakpoints
- [ ] 17.5 Test invoice list responsive behavior
- [ ] 17.6 Verify touch interactions work on mobile
- [ ] 17.7 Test keyboard navigation and accessibility

---

## 18. Build and Quality Assurance

- [x] 18.1 Run TypeScript compiler: `npm run build`
- [x] 18.2 Fix any TypeScript errors
- [ ] 18.3 Run ESLint: `npm run lint`
- [ ] 18.4 Fix any ESLint errors
- [ ] 18.5 Format code with Prettier
- [ ] 18.6 Test with logged-in user
- [ ] 18.7 Test with sample invoice data
- [ ] 18.8 Test all CRUD operations
- [ ] 18.9 Test filtering and sorting
- [ ] 18.10 Test responsive design
- [ ] 18.11 Verify no console errors
- [ ] 18.12 Test RLS policies (try to access another user's data)

---

## 19. Documentation

- [ ] 19.1 Update README.md with invoice features section
- [ ] 19.2 Document invoice creation workflow
- [ ] 19.3 Document invoice status meanings
- [ ] 19.4 Add troubleshooting guide for common issues
- [ ] 19.5 Add screenshot of invoice form and list
- [ ] 19.6 Document calculation formulas for users
