## ADDED Requirements

### Requirement: View Transaction History
The system SHALL display a complete history of all transactions for each invoice.

#### Scenario: Display transaction list on invoice detail
- **WHEN** user navigates to an invoice detail page
- **THEN** system displays a list of all transactions linked to that invoice

#### Scenario: Transaction history sorting
- **WHEN** transaction history is displayed
- **THEN** transactions are sorted by payment_date in descending order (newest first)

#### Scenario: Transaction history columns
- **WHEN** transaction list is displayed
- **THEN** it shows: Payment Date, Amount, Payment Method, Reference Number, and Actions

### Requirement: Transaction History Summary
The system SHALL calculate and display summary information for transaction history.

#### Scenario: Total paid amount
- **WHEN** invoice has multiple transactions
- **THEN** system displays the total amount paid across all transactions

#### Scenario: Remaining balance
- **WHEN** invoice total exceeds total payments
- **THEN** system displays the remaining balance due

#### Scenario: Overpayment indicator
- **WHEN** total payments exceed invoice total
- **THEN** system displays an overpayment warning with the excess amount

#### Scenario: Fully paid indicator
- **WHEN** total payments equal invoice total
- **THEN** system displays a "Fully Paid" badge

### Requirement: Filter Transaction History
The system SHALL allow users to filter transaction history by various criteria.

#### Scenario: Filter by date range
- **WHEN** user specifies a date range filter
- **THEN** system displays only transactions within that date range

#### Scenario: Filter by payment method
- **WHEN** user selects one or more payment methods
- **THEN** system displays only transactions using those methods

#### Scenario: Filter by amount range
- **WHEN** user specifies minimum and/or maximum amount
- **THEN** system displays only transactions within that amount range

#### Scenario: Combined filters
- **WHEN** user applies multiple filters simultaneously
- **THEN** system displays transactions matching all filter criteria

### Requirement: Search Transaction History
The system SHALL allow users to search transaction history by text.

#### Scenario: Search by reference number
- **WHEN** user enters a reference number or partial reference
- **THEN** system displays matching transactions

#### Scenario: Search by notes
- **WHEN** user enters text that appears in transaction notes
- **THEN** system displays matching transactions

#### Scenario: Clear search
- **WHEN** user clears the search input
- **THEN** system displays all transactions without filtering

### Requirement: Transaction History Export
The system SHALL allow users to export transaction history for reconciliation.

#### Scenario: Export to CSV
- **WHEN** user clicks "Export" button
- **THEN** system downloads a CSV file with all transaction data for the invoice

#### Scenario: Export includes summary
- **WHEN** user exports transaction history
- **THEN** the export includes total paid, remaining balance, and invoice total

#### Scenario: Export respects filters
- **WHEN** user has active filters and clicks "Export"
- **THEN** system exports only the filtered transactions

### Requirement: Transaction History Audit Trail
The system SHALL maintain an audit trail of all transaction history views.

#### Scenario: Log transaction history access
- **WHEN** user views transaction history
- **THEN** system logs the access in audit_logs with timestamp and user_id

#### Scenario: Audit trail includes filters
- **WHEN** user applies filters to transaction history
- **THEN** audit log includes the filter criteria used

### Requirement: Transaction History Pagination
The system SHALL paginate transaction history for invoices with many transactions.

#### Scenario: Default page size
- **WHEN** invoice has more than 20 transactions
- **THEN** system displays 20 transactions per page by default

#### Scenario: Navigate pages
- **WHEN** user clicks pagination controls
- **THEN** system displays the next/previous page of transactions

#### Scenario: Page size options
- **WHEN** user changes page size
- **THEN** system offers options: 10, 20, 50, 100 transactions per page
