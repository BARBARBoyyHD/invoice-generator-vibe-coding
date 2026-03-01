## ADDED Requirements

### Requirement: Create Invoice
The system SHALL allow authenticated users to create new invoices with all required fields including client information, line items, tax, down payment, and payment terms.

#### Scenario: Successful invoice creation
- **WHEN** user completes all three steps of the invoice form
- **THEN** system creates invoice with auto-generated invoice number and redirects to invoice detail page

#### Scenario: Create invoice with validation errors
- **WHEN** user submits form with missing required fields
- **THEN** system displays validation errors and prevents submission

#### Scenario: Create invoice while offline
- **WHEN** user attempts to save invoice without internet connection
- **THEN** system saves draft locally and shows offline indicator

---

### Requirement: Read Invoice
The system SHALL allow authenticated users to view individual invoice details with all associated data including client info, line items, calculations, and payment history.

#### Scenario: View invoice details
- **WHEN** user navigates to invoice detail page
- **THEN** system displays complete invoice with all fields and calculations

#### Scenario: View another user's invoice
- **WHEN** user attempts to access invoice not owned by them
- **THEN** system returns 404 Not Found (RLS policy enforcement)

#### Scenario: View non-existent invoice
- **WHEN** user navigates to invoice with invalid ID
- **THEN** system displays "Invoice not found" message with link to invoice list

---

### Requirement: Update Invoice
The system SHALL allow users to edit invoices with status-based restrictions (drafts fully editable, pending partially editable, paid locked).

#### Scenario: Edit draft invoice
- **WHEN** user edits an invoice with "draft" status
- **THEN** system allows all fields to be modified and saves changes

#### Scenario: Edit pending invoice
- **WHEN** user edits an invoice with "pending" status
- **THEN** system allows only notes/terms modifications, line items locked

#### Scenario: Edit paid invoice
- **WHEN** user attempts to edit an invoice with "paid" status
- **THEN** system displays read-only view with edit button disabled

#### Scenario: Concurrent invoice editing
- **WHEN** two users edit same invoice simultaneously (should not happen due to RLS)
- **THEN** system uses optimistic locking with version check

---

### Requirement: Delete Invoice
The system SHALL allow users to soft-delete invoices with status-based restrictions (drafts deletable, pending/paid archived only).

#### Scenario: Delete draft invoice
- **WHEN** user deletes an invoice with "draft" status
- **THEN** system soft-deletes invoice and removes from list view

#### Scenario: Delete pending invoice
- **WHEN** user attempts to delete invoice with "pending" status
- **THEN** system displays confirmation warning and archives instead of deletes

#### Scenario: Delete paid invoice
- **WHEN** user attempts to delete invoice with "paid" status
- **THEN** system prevents deletion and shows "paid invoices cannot be deleted" message

#### Scenario: Restore deleted invoice
- **WHEN** user requests to restore a recently deleted invoice
- **THEN** system restores invoice if within 30-day retention period

---

### Requirement: List Invoices
The system SHALL provide paginated invoice list with sorting, filtering by status/date/client, and search functionality.

#### Scenario: View invoice list
- **WHEN** user navigates to invoices page
- **THEN** system displays paginated list of user's invoices sorted by created_at DESC

#### Scenario: Filter by status
- **WHEN** user selects status filter (e.g., "pending")
- **THEN** system shows only invoices matching selected status

#### Scenario: Filter by date range
- **WHEN** user selects date range (e.g., "last 3 months")
- **THEN** system shows only invoices within selected date range

#### Scenario: Search invoices
- **WHEN** user enters search text
- **THEN** system filters invoices by invoice number, client name, or amount

#### Scenario: Sort by column
- **WHEN** user clicks column header (e.g., "amount")
- **THEN** system sorts invoices by selected column ascending/descending

---

### Requirement: Invoice Security
The system SHALL enforce Row Level Security policies ensuring users can only access their own invoices.

#### Scenario: Access own invoice
- **WHEN** authenticated user requests their own invoice
- **THEN** system returns invoice data successfully

#### Scenario: Access another user's invoice
- **WHEN** user attempts to query invoices not owned by them
- **THEN** RLS policy returns empty result set

#### Scenario: Unauthenticated access attempt
- **WHEN** unauthenticated user attempts to access invoice API
- **THEN** system returns 401 Unauthorized

---

### Requirement: Invoice Data Model
The system SHALL store invoices with all required fields including client reference, line items (JSONB), calculations, status, and timestamps.

#### Scenario: Save invoice with line items
- **WHEN** user creates invoice with multiple line items
- **THEN** system stores line items as JSONB array with quantity, rate, description

#### Scenario: Calculate invoice totals
- **WHEN** invoice is saved
- **THEN** system calculates subtotal, tax, DP, total, and balance correctly

#### Scenario: Track invoice timestamps
- **WHEN** invoice is created/updated
- **THEN** system records created_at, updated_at, and due_date
