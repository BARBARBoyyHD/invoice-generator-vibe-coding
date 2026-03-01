## ADDED Requirements

### Requirement: Supabase Database Connection
The system SHALL establish a secure connection to Supabase PostgreSQL database using environment variables for configuration.

#### Scenario: Browser client initialization
- **WHEN** a client component imports and calls `createClient()` from `@/lib/supabase/client`
- **THEN** the system SHALL initialize a Supabase browser client using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### Scenario: Server client initialization
- **WHEN** a Server Component or API route imports and calls `createClient()` from `@/lib/supabase/server`
- **THEN** the system SHALL initialize a Supabase server client with cookie-based session management

#### Scenario: Missing environment variables
- **WHEN** environment variables are not configured
- **THEN** the system SHALL throw a descriptive error indicating which variable is missing

---

### Requirement: Database Schema Deployment
The system SHALL deploy a complete database schema with 6 tables, indexes, RLS policies, triggers, and views.

#### Scenario: Table creation
- **WHEN** the SQL schema script is executed in Supabase SQL Editor
- **THEN** all 6 tables SHALL be created: `users`, `clients`, `invoices`, `transactions`, `receipts`, `audit_logs`

#### Scenario: Index creation
- **WHEN** the SQL schema script is executed
- **THEN** performance indexes SHALL be created on foreign keys and frequently queried columns

#### Scenario: RLS policy enforcement
- **WHEN** the SQL schema script is executed
- **THEN** Row Level Security SHALL be enabled on all tables with policies restricting users to their own data only

#### Scenario: Trigger deployment
- **WHEN** the SQL schema script is executed
- **THEN** triggers SHALL be created for auto-updating `updated_at` timestamps and calculating invoice totals

#### Scenario: View deployment
- **WHEN** the SQL schema script is executed
- **THEN** dashboard views SHALL be created: `dashboard_revenue`, `monthly_revenue`, `top_clients`

---

### Requirement: Supabase Storage Configuration
The system SHALL configure Supabase Storage bucket for payment proof uploads with appropriate security policies.

#### Scenario: Storage bucket exists
- **WHEN** setup is complete
- **THEN** a storage bucket named `payments` SHALL exist

#### Scenario: Storage RLS policies
- **WHEN** storage policies are configured
- **THEN** users SHALL only be able to upload, view, and delete files in their own folder (`{user_id}/`)

#### Scenario: File upload restriction
- **WHEN** a user attempts to upload a file
- **THEN** the system SHALL restrict file types to images (JPEG, PNG) and PDFs with max size of 5MB

---

### Requirement: TypeScript Type Generation
The system SHALL generate TypeScript types from the Supabase database schema for end-to-end type safety.

#### Scenario: Type generation command
- **WHEN** developer runs `npx supabase gen types typescript --project-id <id> > src/types/database.ts`
- **THEN** a `database.ts` type definition file SHALL be generated with all table types

#### Scenario: Type usage in components
- **WHEN** a component imports types from `@/types/database`
- **THEN** TypeScript SHALL provide autocomplete and type checking for database queries

#### Scenario: Schema change propagation
- **WHEN** the database schema changes
- **THEN** developers SHALL re-run the type generation command to update types

---

### Requirement: Environment Variable Configuration
The system SHALL use environment variables for all configuration values with proper validation.

#### Scenario: Local development setup
- **WHEN** developer creates `.env.local` file
- **THEN** the system SHALL load `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### Scenario: Environment validation
- **WHEN** the application starts
- **THEN** the system SHALL validate that all required environment variables are present

#### Scenario: Public vs private variables
- **WHEN** environment variables are configured
- **THEN** only variables prefixed with `NEXT_PUBLIC_` SHALL be accessible in client components
