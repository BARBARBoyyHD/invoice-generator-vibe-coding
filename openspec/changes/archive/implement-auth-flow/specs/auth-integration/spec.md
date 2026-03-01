## ADDED Requirements

### Requirement: Supabase Login Integration
The system SHALL integrate with Supabase Auth for user login.

#### Scenario: Login with valid credentials
- **WHEN** user enters valid email and password
- **AND** submits login form
- **THEN** the system SHALL call `supabase.auth.signInWithPassword({ email, password })`
- **AND** the system SHALL store user and session in Zustand auth-store

#### Scenario: Login with invalid credentials
- **WHEN** user enters incorrect email or password
- **THEN** the system SHALL catch the Supabase error
- **AND** the system SHALL display generic "Invalid email or password" message

#### Scenario: Login with unconfirmed email
- **WHEN** user attempts login with unconfirmed email (if email confirmation enabled)
- **THEN** the system SHALL display "Please check your email to confirm your account" error

#### Scenario: Login network failure
- **WHEN** network is unavailable during login attempt
- **THEN** the system SHALL catch the network error
- **AND** the system SHALL display "Network error. Please check your connection." message

---

### Requirement: Supabase Signup Integration
The system SHALL integrate with Supabase Auth for user registration.

#### Scenario: Signup with new email
- **WHEN** user enters valid email, password (min 8 chars), and confirmation
- **AND** submits signup form
- **THEN** the system SHALL call `supabase.auth.signUp({ email, password, options })`
- **AND** the system SHALL store user and session in Zustand auth-store
- **AND** the system SHALL redirect to dashboard

#### Scenario: Signup with existing email
- **WHEN** user attempts signup with already registered email
- **THEN** the system SHALL catch the Supabase error
- **AND** the system SHALL display "An account with this email already exists" error

#### Scenario: Signup with weak password
- **WHEN** user enters password less than 8 characters
- **THEN** the system SHALL reject via Zod validation (before calling Supabase)
- **AND** the system SHALL NOT call Supabase signup

#### Scenario: Signup with metadata
- **WHEN** user signs up
- **THEN** the system SHALL optionally pass full_name in signUp options.data
- **AND** the system SHALL create corresponding user record in users table (via Supabase trigger)

---

### Requirement: Supabase Logout Integration
The system SHALL integrate with Supabase Auth for user logout.

#### Scenario: Logout success
- **WHEN** authenticated user clicks logout
- **THEN** the system SHALL call `supabase.auth.signOut()`
- **AND** the system SHALL clear Zustand auth-store (user: null, session: null)
- **AND** the system SHALL redirect to login page

#### Scenario: Logout with network error
- **WHEN** network is unavailable during logout
- **THEN** the system SHALL still clear local auth state
- **AND** the system SHALL redirect to login page
- **AND** the system SHALL log error for debugging (logout best-effort)

#### Scenario: Logout from any page
- **WHEN** user logs out from any dashboard page
- **THEN** the system SHALL invalidate session regardless of current location
- **AND** the system SHALL prevent back-button navigation to protected pages

---

### Requirement: Supabase Password Reset Integration
The system SHALL integrate with Supabase Auth for password reset flow.

#### Scenario: Reset password request
- **WHEN** user enters email and clicks "Send Reset Link"
- **THEN** the system SHALL call `supabase.auth.resetPasswordForEmail(email, { redirectTo })`
- **AND** the system SHALL display "Check your email for reset instructions" message
- **AND** the system SHALL NOT reveal if email exists (security)

#### Scenario: Reset password completion
- **WHEN** user clicks reset link from email (with access_token param)
- **AND** enters new password with confirmation
- **THEN** the system SHALL call `supabase.auth.updateUser({ password })`
- **AND** the system SHALL redirect to login page with success message

#### Scenario: Reset token expired
- **WHEN** user attempts to use expired reset token (> 1 hour)
- **THEN** Supabase SHALL reject the token
- **AND** the system SHALL display "Reset link has expired. Please request a new one." error

#### Scenario: Reset with weak password
- **WHEN** user enters new password less than 8 characters
- **THEN** the system SHALL reject via Zod validation (before calling Supabase)

---

### Requirement: Session Management
The system SHALL manage user sessions using Supabase Auth session handling.

#### Scenario: Session initialization on app load
- **WHEN** application loads
- **THEN** the system SHALL call `supabase.auth.getSession()`
- **AND** the system SHALL initialize Zustand auth-store with session data

#### Scenario: Session persistence across page refresh
- **WHEN** user refreshes the page
- **THEN** Supabase SHALL restore session from HTTP-only cookies
- **AND** the system SHALL restore user state in Zustand store

#### Scenario: Session expiration
- **WHEN** user session expires (default: 30 days)
- **THEN** Supabase SHALL fail to restore session
- **AND** the system SHALL redirect to login page

#### Scenario: Token refresh
- **WHEN** access token expires (default: 1 hour)
- **THEN** Supabase SHALL automatically refresh token using refresh token
- **AND** the system SHALL update session in Zustand store via onAuthStateChange

---

### Requirement: Auth State Listener
The system SHALL listen for authentication state changes.

#### Scenario: Login state change
- **WHEN** user successfully logs in
- **THEN** Supabase onAuthStateChange SHALL fire with SIGNED_IN event
- **AND** the system SHALL update Zustand store with user and session

#### Scenario: Logout state change
- **WHEN** user logs out
- **THEN** Supabase onAuthStateChange SHALL fire with SIGNED_OUT event
- **AND** the system SHALL clear Zustand store

#### Scenario: Token refresh state change
- **WHEN** token is refreshed automatically
- **THEN** Supabase onAuthStateChange SHALL fire with TOKEN_REFRESHED event
- **AND** the system SHALL update session in Zustand store

#### Scenario: Subscription cleanup
- **WHEN** component with auth listener unmounts
- **THEN** the system SHALL unsubscribe from onAuthStateChange
- **AND** the system SHALL prevent memory leaks

---

### Requirement: Error Handling
The system SHALL handle Supabase Auth errors gracefully.

#### Scenario: Invalid credentials error
- **WHEN** Supabase returns "Invalid login credentials" error
- **THEN** the system SHALL map to "Invalid email or password" user message

#### Scenario: Email exists error
- **WHEN** Supabase returns "User already registered" error
- **THEN** the system SHALL display "An account with this email already exists"

#### Scenario: Weak password error
- **WHEN** Supabase returns weak password error
- **THEN** the system SHALL display "Password must be at least 8 characters"

#### Scenario: Network error
- **WHEN** Supabase call fails due to network issue
- **THEN** the system SHALL display "Network error. Please check your connection."
- **AND** the system SHALL log error for debugging

#### Scenario: Unknown error
- **WHEN** Supabase returns unexpected error
- **THEN** the system SHALL display "Something went wrong. Please try again."
- **AND** the system SHALL log full error details for debugging
