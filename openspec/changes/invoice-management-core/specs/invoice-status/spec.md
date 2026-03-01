## ADDED Requirements

### Requirement: Invoice Status States
The system SHALL support four invoice status states: draft, pending, paid, and overdue with clear visual indicators for each.

#### Scenario: Display draft status
- **WHEN** invoice status is "draft"
- **THEN** system shows gray badge with "📝 Draft" label

#### Scenario: Display pending status
- **WHEN** invoice status is "pending"
- **THEN** system shows yellow badge with "⏳ Pending" label

#### Scenario: Display paid status
- **WHEN** invoice status is "paid"
- **THEN** system shows green badge with "✅ Paid" label

#### Scenario: Display overdue status
- **WHEN** invoice status is "overdue"
- **THEN** system shows red badge with "⚠️ Overdue" label

---

### Requirement: Status Transition Rules
The system SHALL enforce business rules for status transitions to prevent invalid state changes.

#### Scenario: Draft to pending transition
- **WHEN** user clicks "Send to Client" on draft invoice
- **THEN** system changes status from draft to pending

#### Scenario: Pending to paid transition
- **WHEN** user marks invoice as paid with payment confirmation
- **THEN** system changes status from pending to paid

#### Scenario: Pending to overdue transition
- **WHEN** invoice due date passes without payment
- **THEN** system automatically changes status to overdue (on next view)

#### Scenario: Overdue to paid transition
- **WHEN** user records payment on overdue invoice
- **THEN** system changes status from overdue to paid

#### Scenario: Paid invoice locked
- **WHEN** user attempts to change paid invoice status
- **THEN** system prevents status change (paid is terminal state)

---

### Requirement: Auto-Overdue Detection
The system SHALL automatically detect and mark invoices as overdue when past due date without payment.

#### Scenario: Detect overdue on page load
- **WHEN** user views invoice list with past-due unpaid invoices
- **THEN** system displays them with "overdue" status badge

#### Scenario: Overdue calculation
- **WHEN** current date > due_date AND status != 'paid'
- **THEN** invoice is considered overdue

#### Scenario: Grace period handling
- **WHEN** invoice is due today
- **THEN** invoice still shows as "pending" (not overdue until tomorrow)

---

### Requirement: Status Filter
The system SHALL allow users to filter invoice list by status.

#### Scenario: Filter by single status
- **WHEN** user selects "pending" filter
- **THEN** system shows only pending invoices

#### Scenario: Filter by multiple statuses
- **WHEN** user selects "paid" and "overdue"
- **THEN** system shows invoices matching either status

#### Scenario: Clear status filter
- **WHEN** user clicks "Clear Filters"
- **THEN** system shows all invoices regardless of status

---

### Requirement: Status Change Audit
The system SHALL log all status changes for audit trail purposes.

#### Scenario: Log status change
- **WHEN** invoice status changes
- **THEN** system creates audit log entry with old_status, new_status, timestamp, user_id

#### Scenario: View status history
- **WHEN** user views invoice detail
- **THEN** system shows status change history timeline
