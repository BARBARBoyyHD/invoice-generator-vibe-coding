## ADDED Requirements

### Requirement: Create Client
The system SHALL allow users to create new clients with the following information:
- Name (required, min 2 characters)
- Email (optional, must be valid email format)
- Phone (optional)
- Company (optional)
- Address (optional)
- Tax ID (optional)
- Notes (optional)

#### Scenario: Successful client creation
- **WHEN** user fills in the client form with valid data
- **AND** user clicks "Save Client" button
- **THEN** client is created in the database
- **AND** user is redirected to clients list
- **AND** success toast message is displayed

#### Scenario: Create client with minimum data
- **WHEN** user provides only the required name field
- **THEN** client is created successfully
- **AND** optional fields are stored as empty strings

#### Scenario: Create client with invalid email
- **WHEN** user enters an invalid email format
- **THEN** form displays validation error
- **AND** client is not created

#### Scenario: Create client with duplicate name
- **WHEN** user creates a client with an existing name
- **THEN** system shows a warning but allows creation
- **AND** displays both clients in the list

### Requirement: Read Clients
The system SHALL allow users to view all their clients with pagination.

#### Scenario: View clients list
- **WHEN** user navigates to /clients page
- **THEN** system displays all clients owned by the user
- **AND** clients are sorted alphabetically by name

#### Scenario: View client details
- **WHEN** user clicks on a client row/card
- **THEN** system displays full client details
- **AND** shows associated invoice history

#### Scenario: Empty state
- **WHEN** user has no clients
- **THEN** system displays empty state message
- **AND** shows "Add Your First Client" CTA button

### Requirement: Update Client
The system SHALL allow users to update existing client information.

#### Scenario: Successful client update
- **WHEN** user edits client information
- **AND** user clicks "Save Changes" button
- **THEN** client data is updated in the database
- **AND** success toast message is displayed
- **AND** changes are reflected in the client list

#### Scenario: Update client validation
- **WHEN** user submits invalid data (e.g., invalid email)
- **THEN** form displays validation errors
- **AND** client is not updated

#### Scenario: Update with concurrent modification
- **WHEN** two users try to update the same client simultaneously
- **THEN** last write wins
- **AND** updated_at timestamp is updated

### Requirement: Delete Client
The system SHALL allow users to delete clients with confirmation.

#### Scenario: Successful client deletion
- **WHEN** user clicks delete on a client
- **AND** user confirms deletion in the dialog
- **THEN** client is soft-deleted (deletedAt timestamp set)
- **AND** client is removed from the list
- **AND** success toast message is displayed

#### Scenario: Delete client with associated invoices
- **WHEN** user tries to delete a client with invoices
- **THEN** system shows warning about affected invoices
- **AND** allows deletion with confirmation
- **AND** invoices remain but client_id is set to null

#### Scenario: Cancel deletion
- **WHEN** user clicks delete but cancels in the confirmation dialog
- **THEN** client is not deleted
- **AND** no changes are made

### Requirement: Search Clients
The system SHALL allow users to search clients by name or email.

#### Scenario: Search by name
- **WHEN** user types in the search box
- **THEN** system filters clients by name (case-insensitive)
- **AND** updates results in real-time (debounced 300ms)

#### Scenario: Search by email
- **WHEN** user types an email address
- **THEN** system filters clients by email match
- **AND** displays matching results

#### Scenario: Clear search
- **WHEN** user clears the search box
- **THEN** system displays all clients again

### Requirement: Paginate Clients
The system SHALL display clients in pages of 20 items.

#### Scenario: View first page
- **WHEN** user loads the clients page
- **THEN** system displays first 20 clients
- **AND** shows pagination controls

#### Scenario: Navigate to next page
- **WHEN** user clicks "Next" or page number
- **THEN** system displays next 20 clients
- **AND** updates URL query params

#### Scenario: Page size change
- **WHEN** user changes page size (if implemented)
- **THEN** system reloads with new page size
- **AND** resets to page 1
