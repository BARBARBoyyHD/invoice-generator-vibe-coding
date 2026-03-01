## ADDED Requirements

### Requirement: Revenue Metrics Display
The system SHALL display four key revenue metrics on the dashboard homepage.

#### Scenario: Display total revenue
- **WHEN** user views the dashboard
- **THEN** the system SHALL display total revenue (sum of all invoices)
- **AND** the system SHALL format the amount as currency

#### Scenario: Display paid revenue
- **WHEN** user views the dashboard
- **THEN** the system SHALL display paid revenue (sum of paid invoices)
- **AND** the system SHALL indicate this is money already received

#### Scenario: Display pending revenue
- **WHEN** user views the dashboard
- **THEN** the system SHALL display pending revenue (sum of pending invoices)
- **AND** the system SHALL indicate this is money awaiting payment

#### Scenario: Display overdue amount
- **WHEN** user views the dashboard
- **THEN** the system SHALL display overdue amount (sum of overdue invoices)
- **AND** the system SHALL highlight this as urgent (different color)

#### Scenario: Empty state for new users
- **WHEN** user has no invoices
- **THEN** the system SHALL display $0.00 for all metrics
- **AND** the system SHALL show "Create your first invoice" CTA

---

### Requirement: Metric Cards Design
The system SHALL display revenue metrics in card-based layout.

#### Scenario: Card layout on desktop
- **WHEN** user views dashboard on desktop (> 1024px)
- **THEN** the system SHALL display 4 cards in a single row
- **AND** each card SHALL show metric name, value, and icon

#### Scenario: Card layout on tablet
- **WHEN** user views dashboard on tablet (640px - 1024px)
- **THEN** the system SHALL display 4 cards in 2x2 grid
- **AND** cards SHALL maintain readability

#### Scenario: Card layout on mobile
- **WHEN** user views dashboard on mobile (< 640px)
- **THEN** the system SHALL display 4 cards in single column
- **AND** cards SHALL stack vertically

#### Scenario: Loading state for cards
- **WHEN** dashboard is fetching data
- **THEN** the system SHALL display skeleton loaders for all 4 cards
- **AND** skeletons SHALL match card dimensions

---

### Requirement: Metrics Calculation
The system SHALL calculate revenue metrics from invoice data.

#### Scenario: Calculate from invoices table
- **WHEN** calculating metrics
- **THEN** the system SHALL query invoices for current user only (RLS)
- **AND** the system SHALL sum totals by status

#### Scenario: Handle different currencies
- **WHEN** user has invoices in different currencies
- **THEN** the system SHALL use user's default currency setting
- **AND** the system SHALL convert if needed (future enhancement)

#### Scenario: Update on invoice changes
- **WHEN** invoice is created, updated, or deleted
- **THEN** the system SHALL refresh metrics on next dashboard load
- **AND** the system SHALL cache results in dashboard-store
