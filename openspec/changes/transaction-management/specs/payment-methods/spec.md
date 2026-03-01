## ADDED Requirements

### Requirement: Payment Method Configuration
The system SHALL support multiple payment methods with extensible configuration.

#### Scenario: Display available payment methods
- **WHEN** user opens the payment method selector
- **THEN** system displays all configured payment methods: Bank Transfer, PayPal, Wise, Cash, Check, Credit Card, Other

#### Scenario: Payment method selection
- **WHEN** user selects a payment method from the dropdown
- **THEN** system stores the selected method as a standardized enum value (e.g., 'bank_transfer', 'paypal')

#### Scenario: Payment method labels
- **WHEN** payment methods are displayed in the UI
- **THEN** system shows human-readable labels (e.g., 'Bank Transfer' not 'bank_transfer')

### Requirement: Payment Method Extensibility
The system SHALL allow easy addition of new payment methods without code changes.

#### Scenario: Add new payment method
- **WHEN** administrator adds a new payment method to the configuration
- **THEN** system makes it available in all payment method selectors without requiring code deployment

#### Scenario: Payment method ordering
- **WHEN** payment methods are displayed
- **THEN** system shows them in a consistent, configurable order (most common first)

### Requirement: Payment Method in Transaction Creation
The system SHALL require payment method selection when creating a transaction.

#### Scenario: Payment method required
- **WHEN** user creates a transaction without selecting a payment method
- **THEN** system displays a validation error preventing submission

#### Scenario: Payment method affects reference number
- **WHEN** user selects 'Bank Transfer' or 'Wise' as payment method
- **THEN** system prompts for reference number (recommended but not required)

#### Scenario: Payment method affects notes
- **WHEN** user selects 'Cash' as payment method
- **THEN** system optionally prompts for additional notes (e.g., receipt location)

### Requirement: Payment Method Filtering
The system SHALL allow users to filter transactions by payment method.

#### Scenario: Filter by single payment method
- **WHEN** user selects a specific payment method filter
- **THEN** system displays only transactions using that payment method

#### Scenario: Filter by multiple payment methods
- **WHEN** user selects multiple payment methods
- **THEN** system displays transactions matching any selected method

#### Scenario: Clear filters
- **WHEN** user clears the payment method filter
- **THEN** system displays all transactions regardless of payment method

### Requirement: Payment Method Analytics
The system SHALL track payment method usage for reporting purposes.

#### Scenario: Payment method breakdown
- **WHEN** user views invoice payment summary
- **THEN** system shows breakdown of payments by method (e.g., "3 payments: 2 Bank Transfer, 1 Cash")

#### Scenario: Most used payment method
- **WHEN** system calculates payment method statistics
- **THEN** it identifies the most frequently used payment method for the user
