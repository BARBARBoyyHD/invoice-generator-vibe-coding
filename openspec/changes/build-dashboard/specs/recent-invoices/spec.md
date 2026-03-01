## ADDED Requirements

### Requirement: Recent Invoices List Display
The system SHALL display a table of recent invoices on the dashboard.

#### Scenario: Display invoices table
- **WHEN** user views the dashboard
- **THEN** the system SHALL display a table with last 5-10 invoices
- **AND** the system SHALL order by created_at descending

#### Scenario: Table columns
- **WHEN** table is rendered
- **THEN** the system SHALL show: Invoice Number, Client, Amount, Status, Date
- **AND** the system SHALL align amounts to right

#### Scenario: Status badges
- **WHEN** displaying invoice status
- **THEN** the system SHALL use shadcn/ui Badge component
- **AND** the system SHALL color-code by status (paid=green, pending=yellow, overdue=red)

#### Scenario: Empty state
- **WHEN** user has no invoices
- **THEN** the system SHALL display empty state message
- **AND** the message SHALL say "No invoices yet"
- **AND** the system SHALL show "Create your first invoice" CTA button

---

### Requirement: Invoice Data Fetching
The system SHALL fetch recent invoices from Supabase.

#### Scenario: Fetch from invoices table
- **WHEN** dashboard loads
- **THEN** the system SHALL query invoices table
- **AND** the system SHALL filter by current user (RLS)
- **AND** the system SHALL limit to 10 results

#### Scenario: Include client info
- **WHEN** fetching invoices
- **THEN** the system SHALL join with clients table
- **AND** the system SHALL include client name in results

#### Scenario: Apply date range filter
- **WHEN** user selects date range
- **THEN** the system SHALL filter invoices by date range
- **AND** the system SHALL update table

---

### Requirement: Table Responsiveness
The system SHALL display responsive invoice table.

#### Scenario: Desktop table
- **WHEN** viewed on desktop (> 1024px)
- **THEN** the system SHALL show all columns
- **AND** the system SHALL show full invoice numbers

#### Scenario: Mobile table
- **WHEN** viewed on mobile (< 640px)
- **THEN** the system SHALL show simplified view
- **AND** the system SHALL hide less important columns
- **OR** the system SHALL use card layout instead of table

#### Scenario: Loading state
- **WHEN** table data is fetching
- **THEN** the system SHALL display skeleton rows
- **AND** the skeletons SHALL match table structure

---

### Requirement: Quick Actions
The system SHALL provide quick actions for recent invoices.

#### Scenario: View invoice link
- **WHEN** user clicks on invoice row
- **THEN** the system SHALL navigate to invoice detail page
- **AND** the system SHALL open in same tab

#### Scenario: Status indicator icons
- **WHEN** displaying status
- **THEN** the system SHALL show icons: ✅ for paid, ⏳ for pending, ⚠️ for overdue
- **AND** the icons SHALL be visible at a glance
