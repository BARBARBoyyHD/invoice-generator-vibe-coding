## ADDED Requirements

### Requirement: Email Schema Validation
The system SHALL validate email addresses using Zod schema.

#### Scenario: Valid email format
- **WHEN** user enters email with valid format (user@domain.com)
- **THEN** the Zod email schema SHALL pass validation

#### Scenario: Invalid email - missing @
- **WHEN** user enters email without @ symbol
- **THEN** the system SHALL reject with "Invalid email address" error

#### Scenario: Invalid email - missing domain
- **WHEN** user enters email without domain (user@)
- **THEN** the system SHALL reject with "Invalid email address" error

#### Scenario: Invalid email - spaces
- **WHEN** user enters email with spaces
- **THEN** the system SHALL reject with "Invalid email address" error

---

### Requirement: Password Schema Validation
The system SHALL validate passwords using Zod schema with minimum length requirement.

#### Scenario: Valid password
- **WHEN** user enters password with 8 or more characters
- **THEN** the Zod password schema SHALL pass validation

#### Scenario: Password too short
- **WHEN** user enters password with less than 8 characters
- **THEN** the system SHALL reject with "Password must be at least 8 characters" error

#### Scenario: Empty password
- **WHEN** user submits form without entering password
- **THEN** the system SHALL reject with required field error

#### Scenario: Password with spaces
- **WHEN** user enters password with leading/trailing spaces
- **THEN** the system SHALL trim whitespace before validation

---

### Requirement: Password Confirmation Validation
The system SHALL validate that password and confirm password fields match.

#### Scenario: Passwords match
- **WHEN** user enters identical values in password and confirm password fields
- **THEN** the validation SHALL pass

#### Scenario: Passwords do not match
- **WHEN** user enters different values in password and confirm password fields
- **THEN** the system SHALL reject with "Passwords do not match" error

#### Scenario: Case-sensitive match
- **WHEN** user enters passwords with different casing (Password vs password)
- **THEN** the system SHALL reject as not matching (case-sensitive comparison)

---

### Requirement: Login Schema
The system SHALL validate login form inputs using combined email and password schema.

#### Scenario: Valid login form
- **WHEN** user enters valid email and password (min 8 chars)
- **THEN** the login schema SHALL pass validation

#### Scenario: Both fields empty
- **WHEN** user submits login form without entering email or password
- **THEN** the system SHALL reject with errors for both fields

#### Scenario: Email valid, password empty
- **WHEN** user enters valid email but no password
- **THEN** the system SHALL reject with password required error

#### Scenario: Email empty, password valid
- **WHEN** user enters password but no email
- **THEN** the system SHALL reject with email required error

---

### Requirement: Signup Schema
The system SHALL validate signup form inputs using comprehensive schema with password confirmation.

#### Scenario: Valid signup form
- **WHEN** user enters valid email, password (min 8 chars), and matching confirmation
- **THEN** the signup schema SHALL pass validation

#### Scenario: All fields empty
- **WHEN** user submits signup form without entering any fields
- **THEN** the system SHALL reject with errors for all required fields

#### Scenario: Email exists check
- **WHEN** user attempts signup with existing email
- **THEN** the system SHALL reject with "An account with this email already exists" error
- **AND** this check SHALL occur during Supabase signup (not client-side)

#### Scenario: Weak password rejection
- **WHEN** user enters password less than 8 characters
- **THEN** the system SHALL reject before calling Supabase signup

---

### Requirement: Reset Password Schema
The system SHALL validate password reset form inputs.

#### Scenario: Valid reset request
- **WHEN** user enters valid email for password reset
- **THEN** the email schema SHALL pass validation

#### Scenario: Valid password update
- **WHEN** user enters new password (min 8 chars) with matching confirmation
- **THEN** the reset password schema SHALL pass validation

#### Scenario: Reset with invalid email
- **WHEN** user enters invalid email for reset request
- **THEN** the system SHALL reject with email format error

#### Scenario: Reset with weak password
- **WHEN** user enters new password less than 8 characters
- **THEN** the system SHALL reject with minimum length error

---

### Requirement: Input Sanitization
The system SHALL sanitize all form inputs before validation and submission.

#### Scenario: Email trimming
- **WHEN** user enters email with leading/trailing spaces
- **THEN** the system SHALL trim whitespace before validation

#### Scenario: Password trimming
- **WHEN** user enters password with leading/trailing spaces
- **THEN** the system SHALL preserve spaces (not trim passwords)

#### Scenario: XSS prevention
- **WHEN** user attempts to enter script tags or HTML in any field
- **THEN** the system SHALL sanitize input to prevent XSS attacks

#### Scenario: Special characters in password
- **WHEN** user enters password with special characters (!@#$%^&*)
- **THEN** the system SHALL accept without modification (all characters allowed)
