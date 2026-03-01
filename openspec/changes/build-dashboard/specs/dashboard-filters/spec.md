## ADDED Requirements

### Requirement: Date Range Filter Display
The system SHALL provide a date range filter for dashboard data.

#### Scenario: Display filter dropdown
- **WHEN** user views the dashboard
- **THEN** the system SHALL display a date range dropdown at top of page
- **AND** the system SHALL show current selection

#### Scenario: Preset options
- **WHEN** user opens dropdown
- **THEN** the system SHALL show options: This Month, Last 3 Months, Last 6 Months, This Year, Custom
- **AND** the system SHALL highlight current selection

#### Scenario: Custom range option
- **WHEN** user selects "Custom"
- **THEN** the system SHALL open a modal or popover
- **AND** the system SHALL show start and end date inputs

---

### Requirement: Filter Application
The system SHALL apply selected date range to all dashboard data.

#### Scenario: Apply to metrics
- **WHEN** user changes date range
- **THEN** the system SHALL recalculate all revenue metrics
- **AND** the system SHALL show only invoices within date range

#### Scenario: Apply to charts
- **WHEN** user changes date range
- **THEN** the system SHALL refetch chart data
- **AND** the system SHALL update both revenue and status charts

#### Scenario: Apply to recent invoices
- **WHEN** user changes date range
- **THEN** the system SHALL filter invoices table
- **AND** the system SHALL show invoices within date range

---

### Requirement: Custom Date Range
The system SHALL allow users to select custom date range.

#### Scenario: Native date inputs
- **WHEN** user selects custom range
- **THEN** the system SHALL show native HTML date inputs
- **AND** the system SHALL show start and end date fields

#### Scenario: Validate date range
- **WHEN** user enters custom dates
- **THEN** the system SHALL ensure end date >= start date
- **AND** the system SHALL disable apply button if invalid

#### Scenario: Apply custom range
- **WHEN** user clicks "Apply"
- **THEN** the system SHALL close modal
- **AND** the system SHALL refresh all dashboard data

---

### Requirement: Filter State Persistence
The system SHALL remember user's date range selection.

#### Scenario: Store in dashboard-store
- **WHEN** user changes date range
- **THEN** the system SHALL store selection in Zustand store
- **AND** the system SHALL persist across page navigation

#### Scenario: Reset to default
- **WHEN** user navigates away and back to dashboard
- **THEN** the system SHALL restore last used date range
- **OR** the system SHALL reset to "This Month" default
