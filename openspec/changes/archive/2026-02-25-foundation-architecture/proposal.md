## Why

Currently, the project has a bare Next.js scaffold with no architectural foundation. The Supabase database schema and RLS policies are not configured, environment variables are not set up, and there is no project structure for components, stores, hooks, or utilities. This change establishes the complete foundation required before building any features, ensuring long-term maintainability and security for both personal use and commercial distribution to freelancers.

## What Changes

- **Supabase Database Setup**: Complete SQL schema with 6 tables (users, clients, invoices, transactions, receipts, audit_logs), RLS policies, triggers, and views
- **Environment Configuration**: `.env.local` with Supabase credentials and app configuration
- **Project Folder Structure**: Organized directories for components, stores, hooks, lib, types following Next.js App Router conventions
- **Supabase Client Configuration**: Dual client setup (browser client for components, server client for Server Components and API routes)
- **Authentication Protection**: Layout-level auth protection for dashboard routes, redirecting unauthenticated users to login
- **Reusable Form Patterns**: Base form components and utilities that will be used with shadcn/ui and React Hook Form
- **TypeScript Type Generation**: Auto-generated types from Supabase schema for end-to-end type safety
- **Middleware Configuration**: Optional middleware for session management and token refresh (if needed beyond layout protection)

## Capabilities

### New Capabilities
- `supabase-integration`: Database connection, client configuration (browser + server), RLS enforcement, type generation from schema
- `authentication-system`: Email/password authentication, session management, protected routes, login/signup/password reset flows
- `project-structure`: Folder organization, path aliases, base layout components, navigation structure, reusable utilities

### Modified Capabilities
- *(None - this is foundational setup, no existing capabilities are being modified)*

## Impact

**Affected Systems:**
- Entire codebase depends on this foundation
- All future features (Dashboard, Invoice Management, Client Management, Payment Proof Upload, PDF Generation) require this architecture
- Supabase database must be configured before any data operations
- Authentication must be in place before building protected features

**Dependencies:**
- Supabase project must exist (user has created project and `payments` bucket)
- Next.js 15 App Router project structure is already scaffolded in `app/` folder

**Future Changes Unlocked:**
- Phase A: shadcn/ui installation + Login page implementation
- Phase D: Dashboard development with real revenue metrics
- Phase C: Design system refinement with Stitch design tokens

**Security Considerations:**
- RLS policies ensure users can only access their own data
- Authentication required for all routes except public invoice view
- JWT tokens stored securely (HTTP-only cookies via Supabase Auth)
- Rate limiting on authentication attempts (Supabase default: 3 attempts per 60 seconds)
