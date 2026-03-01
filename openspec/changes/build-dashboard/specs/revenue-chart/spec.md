## ADDED Requirements

### Requirement: Monthly Revenue Chart Display
The system SHALL display a line chart showing monthly revenue trend.

#### Scenario: Display line chart
- **WHEN** user views the dashboard
- **THEN** the system SHALL display a line chart with monthly revenue
- **AND** the system SHALL show last 6 months by default

#### Scenario: Chart axes labeling
- **WHEN** chart is rendered
- **THEN** the X-axis SHALL show month labels (e.g., "Jan", "Feb")
- **AND** the Y-axis SHALL show currency amounts

#### Scenario: Chart tooltips
- **WHEN** user hovers over a data point
- **THEN** the system SHALL display a tooltip with exact month and revenue
- **AND** the tooltip SHALL format amount as currency

#### Scenario: Empty chart state
- **WHEN** user has no invoices
- **THEN** the system SHALL display empty chart with message
- **AND** the message SHALL say "No revenue data yet"

---

### Requirement: Chart Data Fetching
The system SHALL fetch monthly revenue data from Supabase.

#### Scenario: Fetch from monthly_revenue view
- **WHEN** dashboard loads
- **THEN** the system SHALL query monthly_revenue view
- **AND** the system SHALL filter by current user (RLS)

#### Scenario: Apply date range filter
- **WHEN** user selects date range (e.g., "Last 3 Months")
- **THEN** the system SHALL filter data to selected range
- **AND** the system SHALL refetch and update chart

#### Scenario: Handle insufficient data
- **WHEN** user has less than 6 months of data
- **THEN** the system SHALL show available months only
- **AND** the system SHALL not pad with zeros

---

### Requirement: Chart Responsiveness
The system SHALL render responsive charts that adapt to screen size.

#### Scenario: Responsive container
- **WHEN** chart is viewed on different screen sizes
- **THEN** the system SHALL use Recharts ResponsiveContainer
- **AND** the chart SHALL scale proportionally

#### Scenario: Mobile optimization
- **WHEN** chart is viewed on mobile (< 640px)
- **THEN** the system SHALL reduce label density
- **AND** the system SHALL maintain readability

#### Scenario: Loading state for chart
- **WHEN** chart data is fetching
- **THEN** the system SHALL display skeleton rectangle
- **AND** the skeleton SHALL match chart aspect ratio

---

### Requirement: Chart Customization
The system SHALL use Stitch design system colors and styling.

#### Scenario: Dark theme colors
- **WHEN** chart is rendered
- **THEN** the system SHALL use blue (#2b8cee) for line color
- **AND** the system SHALL use dark background

#### Scenario: Grid and axes styling
- **WHEN** chart is rendered
- **THEN** the system SHALL show subtle grid lines
- **AND** the axes SHALL use muted foreground color
