## MODIFIED Requirements

### Requirement: Email/Password Authentication

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL support user authentication using email and password only, without social login providers, with full form implementation and Supabase Auth integration.

#### Scenario: User signup with email and password
- **WHEN** a new user enters a valid email and password (minimum 8 characters) with matching confirmation
- **AND** submits the signup form with Zod validation
- **THEN** the system SHALL create a new Supabase Auth user via `supabase.auth.signUp()`
- **AND** the system SHALL store user and session in Zustand auth-store
- **AND** the system SHALL redirect to dashboard upon successful signup

#### Scenario: User login with email and password
- **WHEN** an existing user enters correct email and password
- **AND** submits the login form with Zod validation
- **THEN** the system SHALL authenticate via `supabase.auth.signInWithPassword()`
- **AND** the system SHALL create a session stored in HTTP-only cookies
- **AND** the system SHALL update Zustand auth-store with user and session data

#### Scenario: Invalid login credentials
- **WHEN** a user enters incorrect email or password
- **THEN** the system SHALL catch the Supabase error
- **AND** the system SHALL display generic error message "Invalid email or password" without revealing which field was incorrect
- **AND** the system SHALL NOT proceed with login

#### Scenario: Password minimum length validation
- **WHEN** a user attempts to signup or reset password with less than 8 characters
- **THEN** the Zod schema SHALL reject the password before calling Supabase
- **AND** the system SHALL display validation error "Password must be at least 8 characters"

---

### Requirement: Session Management

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL manage user sessions securely with Supabase Auth handling persistence, refresh, and Zustand store synchronization.

#### Scenario: Session persistence across page reloads
- **WHEN** a user is logged in and refreshes the page
- **THEN** Supabase SHALL restore session from HTTP-only cookies automatically
- **AND** the system SHALL call `supabase.auth.getSession()` on app load
- **AND** the user SHALL remain authenticated with session restored in Zustand store

#### Scenario: Session expiration
- **WHEN** a user's session expires (default: 30 days)
- **THEN** Supabase SHALL fail to restore session
- **AND** the system SHALL detect null session
- **AND** the system SHALL redirect the user to the login page

#### Scenario: Logout functionality
- **WHEN** a user clicks the logout button in the user menu
- **THEN** the system SHALL call `supabase.auth.signOut()`
- **AND** the system SHALL clear Zustand auth-store (user: null, session: null)
- **AND** the system SHALL redirect to the login page

#### Scenario: Token refresh
- **WHEN** access token expires (default: 1 hour)
- **THEN** Supabase SHALL automatically refresh using refresh token
- **AND** the system SHALL listen via `onAuthStateChange` for TOKEN_REFRESHED event
- **AND** the system SHALL update session in Zustand store

---

### Requirement: Protected Routes

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL protect dashboard routes by requiring authentication, implemented via layout-level session checks with server-side redirects.

#### Scenario: Accessing dashboard while authenticated
- **WHEN** an authenticated user with valid session navigates to `/dashboard` or any `/dashboard/*` route
- **THEN** the `(dashboard)/layout.tsx` SHALL verify session via `supabase.auth.getSession()`
- **AND** the system SHALL allow access and render the requested page

#### Scenario: Accessing dashboard while unauthenticated
- **WHEN** an unauthenticated user (no session) navigates to `/dashboard` or any `/dashboard/*` route
- **THEN** the server-side layout SHALL detect null session
- **AND** the system SHALL redirect to `/login` using Next.js `redirect()` function
- **AND** the system SHALL NOT render any dashboard content

#### Scenario: Accessing auth routes while logged in
- **WHEN** an authenticated user navigates to `/login` or `/signup`
- **THEN** the system SHALL detect existing session
- **AND** the system SHALL redirect to `/dashboard` to prevent redundant auth

---

### Requirement: Password Reset Flow

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL provide a complete password reset flow via Supabase email links with custom reset password form.

#### Scenario: Password reset request
- **WHEN** a user clicks "Forgot password?" link from login page
- **AND** enters their email address in the reset request form
- **AND** clicks "Send reset link" button
- **THEN** the system SHALL call `supabase.auth.resetPasswordForEmail(email, { redirectTo })`
- **AND** Supabase SHALL send password reset email to the user
- **AND** the system SHALL display success message "Check your email for reset instructions"
- **AND** the system SHALL NOT reveal if email exists (security)

#### Scenario: Password reset link validation
- **WHEN** a user clicks the reset link from the email (contains access_token parameter)
- **THEN** the system SHALL redirect to `/reset-password` page with token
- **AND** the system SHALL validate the token via Supabase
- **AND** the system SHALL allow password reset form to be displayed

#### Scenario: Password reset completion
- **WHEN** a user submits a new password (minimum 8 characters) with confirmation via the reset form
- **AND** clicks "Update Password" button
- **THEN** the system SHALL call `supabase.auth.updateUser({ password })`
- **AND** the system SHALL validate passwords match via Zod schema
- **AND** the system SHALL redirect to login page with success message
- **AND** the system SHALL invalidate the reset token

---

### Requirement: Authentication State Management (Zustand)

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL use a Zustand store for managing authentication state across the application with full auth actions implementation.

#### Scenario: Auth store initialization
- **WHEN** the application loads
- **THEN** the auth store SHALL initialize with `user: null`, `session: null`, `isLoading: true`
- **AND** the system SHALL call `supabase.auth.getSession()` to check for existing session
- **THEN** the auth store SHALL update with session data or remain null if no session

#### Scenario: Login action updates store
- **WHEN** a user successfully logs in via login form
- **THEN** the `login()` action SHALL be called with email and password
- **AND** the auth store SHALL update with `user`, `session` from Supabase response
- **AND** the auth store SHALL set `isLoading: false`
- **AND** the auth store SHALL persist state via persist middleware

#### Scenario: Logout action clears store
- **WHEN** a user logs out via logout button
- **THEN** the `logout()` action SHALL call `supabase.auth.signOut()`
- **AND** the auth store SHALL reset to initial state with `user: null`, `session: null`, `error: null`
- **AND** the auth store SHALL clear persisted state from localStorage

#### Scenario: Signup action updates store
- **WHEN** a user successfully signs up via signup form
- **THEN** the `signup()` action SHALL be called with email, password, and optional full_name
- **AND** the auth store SHALL update with `user`, `session` from Supabase response
- **AND** the auth store SHALL set `isLoading: false`

---

### Requirement: Rate Limiting on Authentication

**FROM:** `openspec/specs/authentication-system/spec.md`

The system SHALL implement rate limiting to prevent brute force attacks, enforced by Supabase Auth with user-friendly error messages.

#### Scenario: Multiple failed login attempts
- **WHEN** a user fails to login 3 or more times within 60 seconds
- **THEN** Supabase SHALL temporarily block further attempts (default rate limiting: 3 attempts per 60 seconds)
- **AND** the system SHALL catch the rate limit error from Supabase
- **AND** the system SHALL display user-friendly error "Too many failed attempts. Please try again later."

#### Scenario: Rate limit error display
- **WHEN** rate limiting is triggered by Supabase
- **THEN** the system SHALL display a user-friendly error message indicating too many attempts
- **AND** the system SHALL disable the login button temporarily
- **AND** the system SHALL log the attempt for security monitoring
