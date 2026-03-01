## ADDED Requirements

### Requirement: Auto-Generate Invoice Number
The system SHALL automatically generate unique invoice numbers following the pattern INV-YYYY-NNN where YYYY is the current year and NNN is a zero-padded sequential number.

#### Scenario: Generate first invoice of year
- **WHEN** user creates first invoice of 2026
- **THEN** system assigns invoice number "INV-2026-001"

#### Scenario: Generate sequential invoice number
- **WHEN** user creates invoice after INV-2026-005
- **THEN** system assigns invoice number "INV-2026-006"

#### Scenario: Generate first invoice of new year
- **WHEN** user creates first invoice of 2027
- **THEN** system assigns invoice number "INV-2027-001" (counter resets per year)

#### Scenario: Handle concurrent invoice creation
- **WHEN** two users create invoices simultaneously
- **THEN** system ensures unique numbers via database transaction/locking

---

### Requirement: Display Invoice Number
The system SHALL display invoice numbers prominently in all invoice views and lists.

#### Scenario: Show invoice number in form
- **WHEN** user opens invoice creation form
- **THEN** system displays "Next invoice number: INV-2026-XXX" as preview

#### Scenario: Show invoice number in list
- **WHEN** user views invoice list
- **THEN** system displays invoice number in first column

#### Scenario: Show invoice number in detail
- **WHEN** user views invoice detail
- **THEN** system displays invoice number as page title/header

---

### Requirement: Invoice Number Immutability
The system SHALL prevent modification of invoice numbers after creation to maintain audit trail integrity.

#### Scenario: Attempt to edit invoice number
- **WHEN** user tries to modify invoice number in edit form
- **THEN** system displays invoice number as read-only field

#### Scenario: Invoice number in database
- **WHEN** invoice is updated
- **THEN** invoice_number field remains unchanged

---

### Requirement: Invoice Number Search
The system SHALL allow users to search invoices by invoice number.

#### Scenario: Search by full invoice number
- **WHEN** user searches "INV-2026-001"
- **THEN** system returns exact match

#### Scenario: Search by partial invoice number
- **WHEN** user searches "INV-2026"
- **THEN** system returns all 2026 invoices

#### Scenario: Search by sequential number only
- **WHEN** user searches "001"
- **THEN** system returns INV-2026-001 if exists
