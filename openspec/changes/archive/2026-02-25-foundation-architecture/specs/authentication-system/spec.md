## ADDED Requirements

### Requirement: Email/Password Authentication
The system SHALL support user authentication using email and password only, without social login providers.

#### Scenario: User signup with email and password
- **WHEN** a new user enters a valid email and password (minimum 8 characters)
- **THEN** the system SHALL create a new Supabase Auth user and send a confirmation email

#### Scenario: User login with email and password
- **WHEN** an existing user enters correct email and password
- **THEN** the system SHALL authenticate the user and create a session

#### Scenario: Invalid login credentials
- **WHEN** a user enters incorrect email or password
- **THEN** the system SHALL display a generic error message without revealing which field was incorrect

#### Scenario: Password minimum length validation
- **WHEN** a user attempts to signup or reset password with less than 8 characters
- **THEN** the system SHALL reject the password with a validation error

---

### Requirement: Session Management
The system SHALL manage user sessions securely with automatic persistence and refresh.

#### Scenario: Session persistence across page reloads
- **WHEN** a user is logged in and refreshes the page
- **THEN** the user SHALL remain authenticated with session restored from cookies

#### Scenario: Session expiration
- **WHEN** a user's session expires (default: 30 days)
- **THEN** the system SHALL redirect the user to the login page

#### Scenario: Logout functionality
- **WHEN** a user clicks the logout button
- **THEN** the system SHALL destroy the session and redirect to the login page

---

### Requirement: Protected Routes
The system SHALL protect dashboard routes by requiring authentication.

#### Scenario: Accessing dashboard while authenticated
- **WHEN** an authenticated user navigates to `/dashboard` or any `/dashboard/*` route
- **THEN** the system SHALL allow access and render the requested page

#### Scenario: Accessing dashboard while unauthenticated
- **WHEN** an unauthenticated user navigates to `/dashboard` or any `/dashboard/*` route
- **THEN** the system SHALL redirect to `/login`

#### Scenario: Accessing auth routes while logged in
- **WHEN** an authenticated user navigates to `/login` or `/signup`
- **THEN** the system SHALL redirect to `/dashboard`

---

### Requirement: Password Reset Flow
The system SHALL provide a password reset flow via email.

#### Scenario: Password reset request
- **WHEN** a user clicks "Forgot password?" and enters their email
- **THEN** the system SHALL send a password reset email via Supabase

#### Scenario: Password reset link validation
- **WHEN** a user clicks the reset link from the email
- **THEN** the system SHALL validate the token and allow password reset

#### Scenario: Password reset completion
- **WHEN** a user submits a new password (minimum 8 characters) via the reset form
- **THEN** the system SHALL update the password and redirect to login

---

### Requirement: Authentication State Management (Zustand)
The system SHALL use a Zustand store for managing authentication state across the application.

#### Scenario: Auth store initialization
- **WHEN** the application loads
- **THEN** the auth store SHALL initialize with `user: null`, `session: null`, `isLoading: true`

#### Scenario: Login action updates store
- **WHEN** a user successfully logs in
- **THEN** the auth store SHALL update with `user`, `session`, and `isLoading: false`

#### Scenario: Logout action clears store
- **WHEN** a user logs out
- **THEN** the auth store SHALL reset to initial state with `user: null`, `session: null`

---

### Requirement: Rate Limiting on Authentication
The system SHALL implement rate limiting to prevent brute force attacks.

#### Scenario: Multiple failed login attempts
- **WHEN** a user fails to login 3 or more times within 60 seconds
- **THEN** Supabase SHALL temporarily block further attempts (default rate limiting)

#### Scenario: Rate limit error display
- **WHEN** rate limiting is triggered
- **THEN** the system SHALL display a user-friendly error message indicating too many attempts
