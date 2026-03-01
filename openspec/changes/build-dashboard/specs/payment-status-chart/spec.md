## ADDED Requirements

### Requirement: Payment Status Chart Display
The system SHALL display a donut chart showing invoice distribution by status.

#### Scenario: Display donut chart
- **WHEN** user views the dashboard
- **THEN** the system SHALL display a donut chart with payment status distribution
- **AND** the system SHALL show segments for: paid, pending, overdue

#### Scenario: Color coding by status
- **WHEN** chart is rendered
- **THEN** the system SHALL use green for paid invoices
- **AND** the system SHALL use yellow for pending invoices
- **AND** the system SHALL use red for overdue invoices

#### Scenario: Chart legend
- **WHEN** chart is rendered
- **THEN** the system SHALL display a legend showing status and count
- **AND** the legend SHALL use matching colors

#### Scenario: Chart center label
- **WHEN** donut chart is rendered
- **THEN** the system SHALL display total invoice count in center
- **AND** the label SHALL show "X invoices"

---

### Requirement: Status Data Calculation
The system SHALL calculate invoice counts by status.

#### Scenario: Count invoices by status
- **WHEN** calculating distribution
- **THEN** the system SHALL count invoices grouped by status
- **AND** the system SHALL exclude cancelled invoices

#### Scenario: Handle zero counts
- **WHEN** a status has zero invoices (e.g., no overdue)
- **THEN** the system SHALL still show the status in legend
- **AND** the system SHALL show 0 count

#### Scenario: Percentage display
- **WHEN** user hovers over chart segment
- **THEN** the system SHALL display tooltip with count and percentage
- **AND** the tooltip SHALL show "X invoices (Y%)"

---

### Requirement: Interactive Chart Features
The system SHALL provide interactive chart elements.

#### Scenario: Hover interaction
- **WHEN** user hovers over chart segment
- **THEN** the system SHALL highlight the segment
- **AND** the system SHALL display tooltip

#### Scenario: Click interaction
- **WHEN** user clicks a chart segment
- **THEN** the system SHALL filter invoices by that status (future)
- **AND** the system SHALL navigate to invoices page with filter

#### Scenario: Loading state
- **WHEN** chart data is fetching
- **THEN** the system SHALL display skeleton circle
- **AND** the skeleton SHALL match donut shape
