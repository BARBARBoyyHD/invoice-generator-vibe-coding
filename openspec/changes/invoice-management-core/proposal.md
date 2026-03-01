## Why

The Invoice Management Core is the heart of the Invoice Generator App - it addresses the primary pain point of manual invoice creation (30-45 minutes) by reducing it to 3-5 minutes with automated templates, real-time calculations, and streamlined workflows. This change implements the core value proposition from PEP Section 7.3 (Sprint 5-6): enabling freelancers to create, edit, manage, and track invoices efficiently.

## What Changes

- **New invoice creation form** with all required fields (client, items, quantities, rates, tax, DP, payment terms)
- **Real-time auto-calculation** for subtotal, tax, DP percentage/amount, total, and balance due
- **Invoice CRUD operations** (Create, Read, Update, Delete) with proper status management
- **Invoice list view** with filtering, sorting, and search capabilities
- **Auto-generated invoice numbers** following pattern INV-YYYY-NNN
- **Invoice status tracking** (Draft, Pending, Paid, Overdue) with visual indicators
- **Client auto-fill** from existing client database when creating invoices
- **Zustand store** for invoice form state management with React Hook Form integration
- **Server Actions** for invoice mutations (create, update, delete)
- **API routes** for invoice operations following `/api/v1/admin/invoices/{action}/{id}` pattern

## Capabilities

### New Capabilities
- `invoice-crud`: Complete invoice lifecycle management (create, read, update, delete) with status tracking
- `invoice-form`: Invoice creation/edit form with real-time calculations, validation, and auto-save
- `invoice-numbering`: Auto-increment invoice number generation (INV-YYYY-NNN format)
- `invoice-status`: Status management workflow (Draft → Pending → Paid/Overdue) with business rules
- `invoice-list`: Invoice listing with filtering (status, date range, client), sorting, and pagination

### Modified Capabilities
- `client-management`: Extending to support client auto-fill in invoice forms (existing clients populate invoice fields)

## Impact

**Frontend Components:**
- New components in `src/components/invoices/` (invoice-form, invoice-list, invoice-card, invoice-status-badge)
- New form components in `src/components/forms/` (invoice-items-array, tax-calculator, dp-calculator)
- Updates to dashboard to link to invoice management

**State Management:**
- New Zustand stores: `invoice-store.ts`, `invoice-form-store.ts`
- Integration with React Hook Form for form handling
- Zod schemas for invoice validation

**Backend/API:**
- New API routes: `/api/v1/admin/invoices/` (list, create, get, update, delete)
- Server Actions for form submissions
- Database queries for invoice operations with RLS policies

**Database:**
- Uses existing `invoices` table with JSONB for line items
- Requires indexes on `user_id`, `status`, `created_at`, `client_id`
- Triggers for auto-calculating totals (if not already implemented)

**Dependencies:**
- Dashboard feature (completed in `build-dashboard`) - invoice list links to detail view
- Authentication (completed in `implement-auth-flow`) - all routes require auth
- Client management - auto-fill existing clients in invoice forms

**Security:**
- All invoice operations require authentication
- RLS policies ensure users can only access their own invoices
- Input validation with Zod schemas on all mutations
- Rate limiting on API endpoints
