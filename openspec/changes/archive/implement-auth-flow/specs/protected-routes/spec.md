## ADDED Requirements

### Requirement: Dashboard Route Protection
The system SHALL protect all dashboard routes from unauthenticated access.

#### Scenario: Unauthenticated access to dashboard
- **WHEN** unauthenticated user navigates to `/dashboard`
- **THEN** the system SHALL redirect to `/login` page
- **AND** the system SHALL NOT render dashboard content

#### Scenario: Unauthenticated access to protected sub-routes
- **WHEN** unauthenticated user navigates to `/invoices`, `/clients`, `/settings`, etc.
- **THEN** the system SHALL redirect to `/login` page
- **AND** the system SHALL preserve the attempted URL for post-login redirect (optional)

#### Scenario: Authenticated access to dashboard
- **WHEN** authenticated user navigates to `/dashboard`
- **THEN** the system SHALL allow access and render dashboard content

#### Scenario: Server-side protection
- **WHEN** dashboard layout loads on server
- **THEN** the system SHALL check session via `supabase.auth.getSession()`
- **AND** the system SHALL redirect before rendering if no session

---

### Requirement: Auth Route Redirects
The system SHALL redirect authenticated users away from auth pages.

#### Scenario: Authenticated user visits login
- **WHEN** authenticated user navigates to `/login`
- **THEN** the system SHALL redirect to `/dashboard`

#### Scenario: Authenticated user visits signup
- **WHEN** authenticated user navigates to `/signup`
- **THEN** the system SHALL redirect to `/dashboard`

#### Scenario: Authenticated user visits reset-password
- **WHEN** authenticated user navigates to `/reset-password`
- **THEN** the system SHALL redirect to `/dashboard`

---

### Requirement: Session-Based Access Control
The system SHALL use session existence as the sole criterion for access control.

#### Scenario: Valid session check
- **WHEN** user has valid Supabase session
- **THEN** the system SHALL grant access to all dashboard routes

#### Scenario: Null session check
- **WHEN** user session is null (not logged in or expired)
- **THEN** the system SHALL deny access to all dashboard routes
- **AND** the system SHALL redirect to login

#### Scenario: Session loading state
- **WHEN** session is being checked (isLoading: true)
- **THEN** the system SHALL display loading skeleton
- **AND** the system SHALL NOT redirect until check completes

---

### Requirement: Protected API Routes
The system SHALL protect all API routes requiring authentication.

#### Scenario: Unauthenticated API request
- **WHEN** unauthenticated user calls `/api/v1/admin/*` endpoint
- **THEN** the system SHALL return 401 Unauthorized response
- **AND** the system SHALL NOT execute the API handler

#### Scenario: Authenticated API request
- **WHEN** authenticated user calls `/api/v1/admin/*` endpoint
- **THEN** the system SHALL verify user session
- **AND** the system SHALL execute the API handler

#### Scenario: API user ID validation
- **WHEN** user makes API request
- **THEN** the system SHALL verify user ID matches session user
- **AND** the system SHALL enforce RLS policies at database level

---

### Requirement: Redirect State Management
The system SHALL manage redirect state properly during authentication checks.

#### Scenario: Redirect with return URL
- **WHEN** user is redirected to login from protected page
- **THEN** the system SHALL optionally store the return URL
- **AND** the system SHALL redirect back after successful login (future enhancement)

#### Scenario: Redirect loop prevention
- **WHEN** auth check is in progress
- **THEN** the system SHALL NOT trigger redirect until check completes
- **AND** the system SHALL prevent infinite redirect loops

#### Scenario: Redirect after logout
- **WHEN** user logs out
- **THEN** the system SHALL redirect to login page
- **AND** the system SHALL clear any stored return URLs
