## ADDED Requirements

### Requirement: Client Form Fields
The system SHALL provide a form with the following fields for client data entry:

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Name | Text | Yes | Min 2 chars, Max 100 chars |
| Email | Email | No | Valid email format |
| Phone | Tel | No | Valid phone format |
| Company | Text | No | Max 100 chars |
| Address | Textarea | No | Max 500 chars |
| Tax ID | Text | No | Max 50 chars |
| Notes | Textarea | No | Max 1000 chars |

#### Scenario: Form renders with all fields
- **WHEN** form is displayed
- **THEN** all fields are visible and editable
- **AND** required fields are marked with asterisk

#### Scenario: Field labels and placeholders
- **WHEN** user views the form
- **THEN** each field has a clear label
- **AND** placeholder text provides examples

### Requirement: Form Validation
The system SHALL validate form input in real-time and on submit.

#### Scenario: Name required validation
- **WHEN** user submits form without name
- **THEN** system shows "Name is required" error
- **AND** focuses on name field

#### Scenario: Name length validation
- **WHEN** user enters less than 2 characters
- **THEN** system shows "Name must be at least 2 characters" error

#### Scenario: Email format validation
- **WHEN** user enters invalid email (e.g., "notanemail")
- **THEN** system shows "Invalid email address" error

#### Scenario: Phone format validation
- **WHEN** user enters phone with letters
- **THEN** system shows "Phone must contain only numbers and +-" error

#### Scenario: Character limit warning
- **WHEN** user approaches character limit (90%)
- **THEN** system shows character count
- **AND** warns when limit is reached

### Requirement: Real-time Validation
The system SHALL validate fields as user types (on blur).

#### Scenario: Validate on blur
- **WHEN** user leaves a field (onBlur)
- **THEN** system validates that field
- **AND** shows error if invalid

#### Scenario: Clear error on fix
- **WHEN** user fixes an invalid field
- **THEN** error message disappears
- **AND** field shows valid state

### Requirement: Form Submission
The system SHALL handle form submission with loading states.

#### Scenario: Submit with valid data
- **WHEN** user fills all required fields correctly
- **AND** clicks "Save Client"
- **THEN** form is submitted
- **AND** button shows loading state
- **AND** success message is shown

#### Scenario: Submit with invalid data
- **WHEN** user submits with validation errors
- **THEN** form prevents submission
- **AND** scrolls to first error
- **AND** shows all error messages

#### Scenario: Submit while loading
- **WHEN** form is submitting
- **THEN** submit button is disabled
- **AND** shows loading spinner
- **AND** prevents duplicate submissions

### Requirement: Form Reset
The system SHALL provide ability to reset form to initial state.

#### Scenario: Reset on cancel
- **WHEN** user clicks "Cancel"
- **THEN** form is reset to initial values
- **AND** dialog closes

#### Scenario: Reset after save
- **WHEN** save is successful
- **THEN** form is reset
- **AND** ready for new entry (if in add mode)

### Requirement: Pre-fill on Edit
The system SHALL pre-fill form with existing client data when editing.

#### Scenario: Load client data
- **WHEN** user opens edit dialog
- **THEN** form is pre-filled with client data
- **AND** all fields are editable

#### Scenario: Edit without changes
- **WHEN** user opens edit and clicks save without changes
- **THEN** system shows "No changes made" message
- **AND** does not update database

### Requirement: Accessibility
The form SHALL be accessible to all users including those using assistive technologies.

#### Scenario: Keyboard navigation
- **WHEN** user presses Tab
- **THEN** focus moves to next field
- **AND** all fields are reachable

#### Scenario: Screen reader support
- **WHEN** screen reader is active
- **THEN** field labels are announced
- **AND** error messages are read aloud

#### Scenario: Error announcement
- **WHEN** form has validation errors
- **THEN** screen reader announces errors
- **AND** focuses on first error

#### Scenario: Required field indication
- **WHEN** field is required
- **THEN** asterisk is visible
- **AND** screen reader announces "required"

### Requirement: Character Limits
The system SHALL enforce character limits on all text fields.

#### Scenario: Name character limit
- **WHEN** user types more than 100 characters
- **THEN** input is truncated at 100
- **OR** typing is prevented

#### Scenario: Address character limit
- **WHEN** user types more than 500 characters
- **THEN** input is truncated at 500

#### Scenario: Notes character limit
- **WHEN** user types more than 1000 characters
- **THEN** input is truncated at 1000
- **AND** character counter shows "1000/1000"

### Requirement: Auto-save Draft (Future)
The system MAY auto-save form data to prevent data loss.

#### Scenario: Auto-save on typing
- **WHEN** user types in form
- **THEN** data is saved to localStorage
- **AND** recovered on accidental close

#### Scenario: Recover draft
- **WHEN** user returns to form after close
- **THEN** system offers to recover draft
- **AND** user can accept or discard

### Requirement: Form Layout
The form SHALL have a clean, organized layout following Stitch design patterns.

#### Scenario: Single column layout
- **WHEN** form is displayed
- **THEN** fields are arranged in single column
- **AND** spacing is consistent (gap-4)

#### Scenario: Responsive design
- **WHEN** viewed on mobile
- **THEN** form is scrollable
- **AND** inputs are touch-friendly (min 44px height)

#### Scenario: Dark theme support
- **WHEN** dark theme is active
- **THEN** form has appropriate dark colors
- **AND** text is readable (contrast ratio ≥ 4.5:1)
