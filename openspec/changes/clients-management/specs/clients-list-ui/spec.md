## ADDED Requirements

### Requirement: Client List Display
The system SHALL display clients in a responsive layout with table view on desktop and card view on mobile.

#### Scenario: Desktop table view
- **WHEN** user views clients page on desktop (≥768px)
- **THEN** system displays clients in a table format
- **AND** shows columns: Name, Email, Phone, Company, Actions

#### Scenario: Mobile card view
- **WHEN** user views clients page on mobile (<768px)
- **THEN** system displays clients as cards
- **AND** shows essential info: Name, Email, Phone, Action buttons

#### Scenario: Table sorting
- **WHEN** user clicks on column header
- **THEN** system sorts by that column (ascending/descending)
- **AND** shows sort indicator icon

### Requirement: Client Actions Menu
The system SHALL provide a dropdown menu with client actions.

#### Scenario: View actions menu
- **WHEN** user clicks the actions (⋮) button
- **THEN** system shows dropdown with: View, Edit, Delete
- **AND** menu closes when clicking outside

#### Scenario: Edit client from menu
- **WHEN** user clicks "Edit" in actions menu
- **THEN** system opens edit dialog with pre-filled form

#### Scenario: Delete client from menu
- **WHEN** user clicks "Delete" in actions menu
- **THEN** system shows confirmation dialog

### Requirement: Add Client Dialog
The system SHALL provide a modal dialog for adding new clients.

#### Scenario: Open add dialog
- **WHEN** user clicks "Add Client" button
- **THEN** system opens modal dialog
- **AND** displays empty client form
- **AND** focuses on name field

#### Scenario: Close dialog without saving
- **WHEN** user clicks "Cancel" or close button
- **THEN** dialog closes without saving
- **AND** form is reset for next use

#### Scenario: Dialog backdrop click
- **WHEN** user clicks outside the dialog
- **THEN** dialog closes (optional, configurable)

### Requirement: Edit Client Dialog
The system SHALL provide a modal dialog for editing existing clients.

#### Scenario: Open edit dialog
- **WHEN** user selects "Edit" from actions menu
- **THEN** system opens modal dialog
- **AND** pre-fills form with current client data

#### Scenario: Save changes
- **WHEN** user modifies fields and clicks "Save"
- **THEN** system validates and saves changes
- **AND** closes dialog
- **AND** updates client list

### Requirement: Delete Confirmation Dialog
The system SHALL show a confirmation dialog before deleting a client.

#### Scenario: Show delete warning
- **WHEN** user initiates delete
- **THEN** system shows confirmation dialog
- **AND** displays client name being deleted

#### Scenario: Warning for client with invoices
- **WHEN** client has associated invoices
- **THEN** system shows warning message
- **AND** lists number of affected invoices

#### Scenario: Confirm deletion
- **WHEN** user clicks "Delete" in confirmation dialog
- **THEN** system proceeds with deletion
- **AND** closes dialog

### Requirement: Search UI
The system SHALL provide a search input for filtering clients.

#### Scenario: Search input display
- **WHEN** user loads clients page
- **THEN** system shows search input at the top
- **AND** shows search icon

#### Scenario: Real-time search
- **WHEN** user types in search box
- **THEN** system filters results in real-time
- **AND** debounces input (300ms)

#### Scenario: Clear search button
- **WHEN** user has text in search box
- **THEN** system shows clear (X) button
- **AND** clicking it clears search and resets list

### Requirement: Pagination UI
The system SHALL display pagination controls for navigating client pages.

#### Scenario: Show pagination controls
- **WHEN** there are more than 20 clients
- **THEN** system shows pagination at the bottom
- **AND** displays current page and total pages

#### Scenario: Page navigation buttons
- **WHEN** user clicks "Previous" or "Next"
- **THEN** system navigates to adjacent page
- **AND** disables buttons at boundaries

#### Scenario: Page number buttons
- **WHEN** user clicks a page number
- **THEN** system navigates to that page
- **AND** highlights current page

### Requirement: Loading State
The system SHALL show loading indicators while fetching data.

#### Scenario: Initial load
- **WHEN** page is loading
- **THEN** system shows skeleton loaders
- **AND** disables interactive elements

#### Scenario: Search loading
- **WHEN** search is in progress
- **THEN** system shows spinner in search box
- **AND** dimms previous results

### Requirement: Error State
The system SHALL display error messages when operations fail.

#### Scenario: Fetch error
- **WHEN** client list fails to load
- **THEN** system shows error alert
- **AND** provides "Retry" button

#### Scenario: Save error
- **WHEN** save operation fails
- **THEN** system shows error toast
- **AND** keeps dialog open for retry

#### Scenario: Delete error
- **WHEN** delete operation fails
- **THEN** system shows error toast
- **AND** keeps client in list

### Requirement: Success Feedback
The system SHALL provide feedback for successful operations.

#### Scenario: Create success
- **WHEN** client is created successfully
- **THEN** system shows success toast
- **AND** message includes client name

#### Scenario: Update success
- **WHEN** client is updated successfully
- **THEN** system shows success toast
- **AND** message is brief ("Client updated")

#### Scenario: Delete success
- **WHEN** client is deleted successfully
- **THEN** system shows success toast
- **AND** removes client from view
