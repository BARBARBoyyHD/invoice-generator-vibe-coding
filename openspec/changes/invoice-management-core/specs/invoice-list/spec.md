## ADDED Requirements

### Requirement: Invoice List View
The system SHALL display invoices in a responsive table (desktop) and card (mobile) layout with essential invoice information.

#### Scenario: Display invoice list on desktop
- **WHEN** user views invoices page on desktop (>1024px)
- **THEN** system shows table with columns: Invoice #, Client, Amount, Status, Date, Actions

#### Scenario: Display invoice list on mobile
- **WHEN** user views invoices page on mobile (<640px)
- **THEN** system shows card layout with stacked invoice information

#### Scenario: Empty state for new users
- **WHEN** user has no invoices
- **THEN** system displays empty state with "Create your first invoice" CTA button

---

### Requirement: Invoice Pagination
The system SHALL paginate invoice list with configurable page size and page navigation controls.

#### Scenario: Display first page
- **WHEN** user opens invoice list
- **THEN** system shows first 20 invoices (default page size)

#### Scenario: Navigate to next page
- **WHEN** user clicks "Next" or page number
- **THEN** system loads and displays next page of invoices

#### Scenario: Navigate to previous page
- **WHEN** user is on page 2+ and clicks "Previous"
- **THEN** system loads and displays previous page

#### Scenario: Jump to specific page
- **WHEN** user enters page number
- **THEN** system navigates to specified page

---

### Requirement: Invoice Sorting
The system SHALL allow users to sort invoices by any column in ascending or descending order.

#### Scenario: Sort by date
- **WHEN** user clicks "Date" column header
- **THEN** system toggles between DESC (newest first) and ASC (oldest first)

#### Scenario: Sort by amount
- **WHEN** user clicks "Amount" column header
- **THEN** system sorts invoices by total amount

#### Scenario: Sort by client name
- **WHEN** user clicks "Client" column header
- **THEN** system sorts invoices alphabetically by client name

#### Scenario: Sort indicator
- **WHEN** column is sorted
- **THEN** system shows sort direction icon (↑ or ↓) next to column header

---

### Requirement: Invoice Filtering
The system SHALL provide filtering options for date range, client, and status with clear filter state display.

#### Scenario: Filter by date range
- **WHEN** user selects "Last 3 Months"
- **THEN** system shows only invoices created within last 3 months

#### Scenario: Filter by client
- **WHEN** user selects specific client from dropdown
- **THEN** system shows only invoices for selected client

#### Scenario: Combine multiple filters
- **WHEN** user sets date range AND status filters
- **THEN** system shows invoices matching all filter criteria

#### Scenario: Clear all filters
- **WHEN** user clicks "Clear Filters" button
- **THEN** system resets all filters and shows full invoice list

#### Scenario: Filter state in URL
- **WHEN** user applies filters
- **THEN** system updates URL query params for shareability

---

### Requirement: Invoice Search
The system SHALL provide text search across invoice number, client name, and amount fields.

#### Scenario: Search by invoice number
- **WHEN** user types "INV-2026-001"
- **THEN** system filters to matching invoice

#### Scenario: Search by client name
- **WHEN** user types client name partial match
- **THEN** system filters to invoices with matching client

#### Scenario: Search by amount
- **WHEN** user types "500"
- **THEN** system filters to invoices with amount containing 500

#### Scenario: Clear search
- **WHEN** user clears search input or clicks X
- **THEN** system removes search filter and shows all invoices

---

### Requirement: Invoice Actions
The system SHALL provide context-appropriate actions for each invoice based on its status.

#### Scenario: Draft invoice actions
- **WHEN** invoice status is "draft"
- **THEN** system shows actions: View, Edit, Delete, Send

#### Scenario: Pending invoice actions
- **WHEN** invoice status is "pending"
- **THEN** system shows actions: View, Mark as Paid, Download

#### Scenario: Paid invoice actions
- **WHEN** invoice status is "paid"
- **THEN** system shows actions: View, Download, Duplicate

#### Scenario: Overdue invoice actions
- **WHEN** invoice status is "overdue"
- **THEN** system shows actions: View, Mark as Paid, Send Reminder

---

### Requirement: Responsive Design
The system SHALL adapt invoice list layout for desktop, tablet, and mobile screen sizes.

#### Scenario: Desktop layout (>1024px)
- **WHEN** viewed on desktop
- **THEN** system shows full table with all columns visible

#### Scenario: Tablet layout (640px - 1024px)
- **WHEN** viewed on tablet
- **THEN** system shows simplified table with essential columns only

#### Scenario: Mobile layout (<640px)
- **WHEN** viewed on mobile
- **THEN** system shows card layout with stacked information and touch-friendly actions

---

### Requirement: Bulk Actions
The system SHALL allow users to perform actions on multiple selected invoices.

#### Scenario: Select multiple invoices
- **WHEN** user checks multiple invoice checkboxes
- **THEN** system shows selection count and bulk action menu

#### Scenario: Bulk delete drafts
- **WHEN** user selects multiple draft invoices and clicks "Delete"
- **THEN** system shows confirmation and deletes all selected

#### Scenario: Bulk mark as paid
- **WHEN** user selects multiple pending invoices and clicks "Mark as Paid"
- **THEN** system updates status to paid for all selected

#### Scenario: Clear selection
- **WHEN** user clicks "Clear Selection" or clicks outside
- **THEN** system deselects all invoices
