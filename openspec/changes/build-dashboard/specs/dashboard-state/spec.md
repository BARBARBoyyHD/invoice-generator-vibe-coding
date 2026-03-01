## ADDED Requirements

### Requirement: Dashboard Store State
The system SHALL maintain dashboard state in a Zustand store.

#### Scenario: Define state interface
- **WHEN** dashboard-store is created
- **THEN** it SHALL include: metrics, monthlyData, statusData, recentInvoices, isLoading, error, dateRange

#### Scenario: Initialize with null data
- **WHEN** store is initialized
- **THEN** all data fields SHALL be null
- **AND** isLoading SHALL be false

#### Scenario: Persist date range
- **WHEN** user changes date range
- **THEN** the system SHALL persist to localStorage
- **AND** the system SHALL restore on next visit

---

### Requirement: Dashboard Store Actions
The system SHALL provide actions for dashboard data management.

#### Scenario: Fetch metrics action
- **WHEN** fetchMetrics is called
- **THEN** the system SHALL set isLoading to true
- **AND** the system SHALL fetch from Supabase
- **AND** the system SHALL update metrics state
- **AND** the system SHALL set isLoading to false

#### Scenario: Set date range action
- **WHEN** setDateRange is called
- **THEN** the system SHALL update dateRange state
- **AND** the system SHALL trigger data refetch

#### Scenario: Refresh action
- **WHEN** refreshDashboard is called
- **THEN** the system SHALL refetch all data
- **AND** the system SHALL update all state fields

---

### Requirement: Error Handling in Store
The system SHALL handle errors gracefully in dashboard store.

#### Scenario: Store error state
- **WHEN** data fetching fails
- **THEN** the system SHALL set error state with message
- **AND** the system SHALL set isLoading to false

#### Scenario: Clear error
- **WHEN** user retries or changes filters
- **THEN** the system SHALL clear error state
- **AND** the system SHALL retry fetching

---

### Requirement: Data Caching
The system SHALL cache dashboard data to prevent unnecessary refetches.

#### Scenario: Cache fetched data
- **WHEN** data is successfully fetched
- **THEN** the system SHALL store in Zustand store
- **AND** the system SHALL use cached data on next load

#### Scenario: Invalidate cache
- **WHEN** invoice is created/updated/deleted
- **THEN** the system SHALL invalidate dashboard cache
- **AND** the system SHALL refetch on next dashboard visit

#### Scenario: Cache expiration
- **WHEN** cached data is older than 5 minutes
- **THEN** the system SHALL refetch on dashboard load
- **AND** the system SHALL show stale data while fetching
