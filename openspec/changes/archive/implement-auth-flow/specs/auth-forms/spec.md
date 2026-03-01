## ADDED Requirements

### Requirement: Login Form
The system SHALL provide a functional login form for user authentication.

#### Scenario: Successful login
- **WHEN** user enters valid email and password
- **AND** clicks "Sign In" button
- **THEN** the system SHALL authenticate the user and redirect to dashboard

#### Scenario: Invalid credentials
- **WHEN** user enters incorrect email or password
- **THEN** the system SHALL display "Invalid email or password" error message
- **AND** the system SHALL NOT reveal which field was incorrect

#### Scenario: Empty form submission
- **WHEN** user submits login form without entering email or password
- **THEN** the system SHALL display validation errors for empty fields

#### Scenario: Loading state during login
- **WHEN** user clicks "Sign In" button
- **THEN** the button SHALL display loading indicator and become disabled
- **AND** the system SHALL prevent multiple submissions

#### Scenario: Password visibility toggle
- **WHEN** user clicks the eye icon in password field
- **THEN** the password SHALL toggle between visible and hidden

---

### Requirement: Signup Form
The system SHALL provide a functional signup form for new user registration.

#### Scenario: Successful signup
- **WHEN** user enters valid email, password (min 8 chars), and matching confirmation
- **AND** clicks "Create Account" button
- **THEN** the system SHALL create a new Supabase Auth user
- **AND** the system SHALL redirect to dashboard

#### Scenario: Email already exists
- **WHEN** user attempts to signup with an existing email
- **THEN** the system SHALL display "An account with this email already exists" error

#### Scenario: Password too short
- **WHEN** user enters password less than 8 characters
- **THEN** the system SHALL display "Password must be at least 8 characters" error

#### Scenario: Passwords do not match
- **WHEN** user enters different values in password and confirm password fields
- **THEN** the system SHALL display "Passwords do not match" error

#### Scenario: Invalid email format
- **WHEN** user enters email without valid format (missing @ or domain)
- **THEN** the system SHALL display "Invalid email address" error

---

### Requirement: Password Reset Form
The system SHALL provide a password reset flow via email.

#### Scenario: Password reset request
- **WHEN** user clicks "Forgot password?" link on login page
- **AND** enters their email address
- **AND** clicks "Send Reset Link" button
- **THEN** the system SHALL call Supabase resetPasswordForEmail
- **AND** the system SHALL display "Check your email for reset instructions" message

#### Scenario: Password reset link
- **WHEN** user receives password reset email from Supabase
- **AND** clicks the reset link in the email
- **THEN** the system SHALL redirect to reset password page with access token

#### Scenario: Password reset completion
- **WHEN** user enters new password (min 8 chars) and confirmation
- **AND** clicks "Update Password" button
- **THEN** the system SHALL update the user's password via Supabase
- **AND** the system SHALL redirect to login page with success message

#### Scenario: Expired reset token
- **WHEN** user attempts to use an expired reset token (> 1 hour)
- **THEN** the system SHALL display "Reset link has expired. Please request a new one." error

---

### Requirement: Form Validation
The system SHALL validate all authentication form inputs using Zod schemas.

#### Scenario: Email validation
- **WHEN** user enters email in any auth form
- **THEN** the system SHALL validate email format using Zod email schema
- **AND** the system SHALL reject invalid formats with clear error message

#### Scenario: Password validation
- **WHEN** user enters password in signup or reset form
- **THEN** the system SHALL validate minimum length (8 characters)
- **AND** the system SHALL display validation error if too short

#### Scenario: Real-time validation
- **WHEN** user types in form fields
- **THEN** the system SHALL validate on blur (field exit)
- **AND** the system SHALL display errors immediately

#### Scenario: Form-level validation
- **WHEN** user submits form
- **THEN** the system SHALL validate all fields before submission
- **AND** the system SHALL prevent submission if any field is invalid

---

### Requirement: Logout Functionality
The system SHALL provide logout functionality for authenticated users.

#### Scenario: User menu logout
- **WHEN** authenticated user clicks user menu in navbar
- **AND** clicks "Logout" option
- **THEN** the system SHALL call Supabase auth.signOut()
- **AND** the system SHALL clear Zustand auth store
- **AND** the system SHALL redirect to login page

#### Scenario: Session cleanup
- **WHEN** user logs out
- **THEN** the system SHALL invalidate the Supabase session
- **AND** the system SHALL clear any persisted auth state

#### Scenario: Logout from any page
- **WHEN** user logs out from any dashboard page
- **THEN** the system SHALL redirect to login page regardless of current location
