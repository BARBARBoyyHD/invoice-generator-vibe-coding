## ADDED Requirements

### Requirement: Create Transaction
The system SHALL allow users to create a new transaction record linked to an invoice.

#### Scenario: Successful transaction creation
- **WHEN** user submits a valid transaction form with amount, payment method, and payment date
- **THEN** system creates the transaction and displays a success message

#### Scenario: Transaction linked to invoice
- **WHEN** user creates a transaction from an invoice detail page
- **THEN** the transaction is automatically linked to that invoice via invoice_id

#### Scenario: Transaction linked to user
- **WHEN** user creates a transaction
- **THEN** the transaction is automatically linked to the authenticated user via user_id

#### Scenario: Invalid amount validation
- **WHEN** user enters a negative or zero amount
- **THEN** system displays a validation error and prevents submission

#### Scenario: Missing required fields
- **WHEN** user submits form without required fields (amount, payment method, payment date)
- **THEN** system displays validation errors for each missing field

### Requirement: Update Transaction
The system SHALL allow users to edit existing transaction records.

#### Scenario: Successful transaction update
- **WHEN** user modifies transaction details and saves
- **THEN** system updates the transaction and displays a success message

#### Scenario: Update preserves audit data
- **WHEN** user updates a transaction
- **THEN** the created_at timestamp and original user_id remain unchanged

#### Scenario: Update validation
- **WHEN** user enters invalid data during update
- **THEN** system displays validation errors and preserves valid existing data

### Requirement: Delete Transaction
The system SHALL allow users to delete transaction records with soft delete behavior.

#### Scenario: Successful transaction deletion
- **WHEN** user confirms deletion of a transaction
- **THEN** system marks the transaction as deleted (deleted_at timestamp) and removes it from view

#### Scenario: Delete confirmation
- **WHEN** user clicks delete on a transaction
- **THEN** system displays a confirmation dialog before proceeding

#### Scenario: Delete cascades to invoice
- **WHEN** an invoice is deleted
- **THEN** all associated transactions are automatically deleted (CASCADE DELETE)

### Requirement: Retrieve Single Transaction
The system SHALL allow users to view details of a specific transaction.

#### Scenario: View transaction details
- **WHEN** user requests a specific transaction by ID
- **THEN** system returns the transaction with all metadata

#### Scenario: Unauthorized access
- **WHEN** user attempts to view another user's transaction
- **THEN** system returns a 403 Forbidden error (RLS policy enforcement)

### Requirement: List Transactions by Invoice
The system SHALL allow users to retrieve all transactions for a specific invoice.

#### Scenario: List transactions for invoice
- **WHEN** user views an invoice detail page
- **THEN** system displays all transactions linked to that invoice, sorted by payment_date descending

#### Scenario: Empty transaction list
- **WHEN** an invoice has no transactions
- **THEN** system displays a message indicating no payments recorded yet

#### Scenario: Multiple transactions display
- **WHEN** an invoice has multiple payments
- **THEN** system displays all transactions with total paid amount calculated

### Requirement: Transaction Data Integrity
The system SHALL enforce data integrity for all transaction records.

#### Scenario: Foreign key enforcement
- **WHEN** user attempts to create a transaction with invalid invoice_id or user_id
- **THEN** system rejects the operation with a foreign key constraint error

#### Scenario: Amount precision
- **WHEN** user enters an amount with more than 2 decimal places
- **THEN** system rounds to 2 decimal places (cents)

#### Scenario: Payment date validation
- **WHEN** user enters a future payment date
- **THEN** system allows the entry (pre-recorded payments are valid)
