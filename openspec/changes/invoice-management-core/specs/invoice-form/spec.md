## ADDED Requirements

### Requirement: Multi-Step Form Navigation
The system SHALL implement a 3-step wizard form for invoice creation with progressive disclosure and step validation.

#### Scenario: Navigate forward through steps
- **WHEN** user completes step 1 and clicks "Next"
- **THEN** system validates step 1 fields and advances to step 2

#### Scenario: Navigate backward through steps
- **WHEN** user clicks "Back" on step 2 or 3
- **THEN** system returns to previous step without losing data

#### Scenario: Submit incomplete form
- **WHEN** user attempts to submit form with incomplete required fields
- **THEN** system displays validation errors and prevents navigation to next step

#### Scenario: Return to form after browser close
- **WHEN** user closes browser mid-form and returns within 7 days
- **THEN** system offers to recover draft from localStorage

---

### Requirement: Real-Time Calculations
The system SHALL perform real-time calculations for subtotal, tax amount, down payment, total, and balance due as user enters data.

#### Scenario: Calculate subtotal
- **WHEN** user enters line item quantity and rate
- **THEN** system updates subtotal immediately (quantity × rate summed for all items)

#### Scenario: Calculate tax amount
- **WHEN** user enters tax rate percentage
- **THEN** system calculates tax amount as subtotal × (taxRate / 100)

#### Scenario: Calculate DP as percentage
- **WHEN** user selects DP percentage option and enters value
- **THEN** system calculates DP amount as (subtotal + tax) × (dpPercentage / 100)

#### Scenario: Calculate DP as fixed amount
- **WHEN** user selects DP fixed amount option and enters value
- **THEN** system uses entered value directly as DP amount

#### Scenario: Calculate balance due
- **WHEN** invoice has payments recorded
- **THEN** system shows balance = total - payments

#### Scenario: Handle rounding
- **WHEN** calculations result in more than 2 decimal places
- **THEN** system rounds to 2 decimal places using standard rounding

---

### Requirement: Line Items Array Management
The system SHALL allow users to add, edit, reorder, and remove line items dynamically within the invoice form.

#### Scenario: Add new line item
- **WHEN** user clicks "Add Item" button
- **THEN** system adds empty line item row with quantity=1, rate=0

#### Scenario: Remove line item
- **WHEN** user clicks remove button on a line item
- **THEN** system removes item and recalculates totals

#### Scenario: Edit line item details
- **WHEN** user modifies quantity, rate, or description
- **THEN** system updates calculations in real-time

#### Scenario: Handle single line item
- **WHEN** only one line item exists
- **THEN** system disables remove button (minimum 1 item required)

---

### Requirement: Form State Persistence
The system SHALL persist form state to localStorage using Zustand persist middleware for draft recovery.

#### Scenario: Auto-save form state
- **WHEN** user enters data in form fields
- **THEN** system saves to localStorage within 1 second

#### Scenario: Recover draft on return
- **WHEN** user returns to invoice form with existing draft
- **THEN** system displays "Recover draft?" prompt

#### Scenario: Clear draft after save
- **WHEN** user successfully saves invoice
- **THEN** system clears localStorage draft

#### Scenario: Discard draft
- **WHEN** user clicks "Discard Draft"
- **THEN** system clears localStorage and starts fresh form

---

### Requirement: Client Auto-Fill
The system SHALL allow users to select existing clients and auto-populate client information in the invoice form.

#### Scenario: Select existing client
- **WHEN** user selects client from dropdown
- **THEN** system auto-fills client name, email, address fields

#### Scenario: Create new client from form
- **WHEN** user clicks "Add New Client"
- **THEN** system opens client creation modal, then populates selection

#### Scenario: Override auto-filled data
- **WHEN** user modifies auto-filled client fields
- **THEN** system uses overridden values for this invoice only

---

### Requirement: Form Validation
The system SHALL validate all form fields using Zod schemas with clear error messages for each field.

#### Scenario: Validate required fields
- **WHEN** user leaves required field empty
- **THEN** system displays "{field} is required" error

#### Scenario: Validate email format
- **WHEN** user enters invalid email format
- **THEN** system displays "Invalid email format" error

#### Scenario: Validate positive numbers
- **WHEN** user enters negative quantity or rate
- **THEN** system displays "{field} must be greater than 0" error

#### Scenario: Validate due date
- **WHEN** user sets due date before invoice date
- **THEN** system displays "Due date must be after invoice date" error

#### Scenario: Validate line items
- **WHEN** invoice has no line items
- **THEN** system displays "At least one line item is required" error

---

### Requirement: Form Submission Feedback
The system SHALL provide clear visual feedback during form submission with loading states and success/error notifications.

#### Scenario: Show loading state during save
- **WHEN** user clicks "Save Invoice"
- **THEN** system displays loading spinner and disables submit button

#### Scenario: Handle successful save
- **WHEN** invoice saves successfully
- **THEN** system displays success toast and redirects to invoice detail

#### Scenario: Handle save error
- **WHEN** save fails due to server error
- **THEN** system displays error message and allows retry

#### Scenario: Handle network error
- **WHEN** save fails due to network issue
- **THEN** system displays offline message and saves draft locally
