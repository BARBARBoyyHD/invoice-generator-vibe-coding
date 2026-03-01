## ADDED Requirements

### Requirement: Project Folder Structure
The system SHALL follow a standardized folder structure for organization and maintainability.

#### Scenario: Root folder organization
- **WHEN** viewing the project structure
- **THEN** the Next.js application SHALL reside in `app/` subfolder, separate from `docs/` and `openspec/`

#### Scenario: Source folder structure
- **WHEN** viewing `app/src/` directory
- **THEN** it SHALL contain: `app/`, `components/`, `lib/`, `stores/`, `hooks/`, `types/`

#### Scenario: App Router structure
- **WHEN** viewing `app/src/app/` directory
- **THEN** it SHALL have route groups: `(auth)/` for public routes, `(dashboard)/` for protected routes

---

### Requirement: Component Directory Structure
The system SHALL organize components into categorized directories for reusability.

#### Scenario: UI components directory
- **WHEN** shadcn/ui is installed (Phase A)
- **THEN** UI components SHALL be located in `components/ui/`

#### Scenario: Form components directory
- **WHEN** form components are created
- **THEN** they SHALL be located in `components/forms/`

#### Scenario: Layout components directory
- **WHEN** layout components are created
- **THEN** they SHALL be located in `components/layout/` (Sidebar, Navbar, Header)

---

### Requirement: Library and Utilities Organization
The system SHALL organize utility functions and library code for DRY principles.

#### Scenario: Supabase client location
- **WHEN** Supabase clients are created
- **THEN** they SHALL be located in `lib/supabase/` with `client.ts` (browser) and `server.ts` (server)

#### Scenario: API handler location
- **WHEN** API base handlers are created
- **THEN** they SHALL be located in `lib/api/` with `base-handler.ts`

#### Scenario: Utility functions location
- **WHEN** utility functions are created
- **THEN** they SHALL be located in `lib/utils/` (e.g., `cn.ts`, `format.ts`, `calculate.ts`)

#### Scenario: Zod schemas location
- **WHEN** validation schemas are created
- **THEN** they SHALL be located in `lib/validations/` (e.g., `invoice.schema.ts`, `client.schema.ts`)

---

### Requirement: Zustand Store Organization
The system SHALL organize Zustand stores in a dedicated directory with consistent patterns.

#### Scenario: Store directory location
- **WHEN** stores are created
- **THEN** they SHALL be located in `stores/` directory

#### Scenario: Store naming convention
- **WHEN** creating a new store
- **THEN** it SHALL be named `{feature}-store.ts` (e.g., `auth-store.ts`, `invoice-form-store.ts`)

#### Scenario: Store pattern consistency
- **WHEN** creating a store
- **THEN** it SHALL use `create()` with optional `persist()` middleware following the established pattern

---

### Requirement: Custom Hooks Organization
The system SHALL organize custom hooks in a dedicated directory for reusable logic.

#### Scenario: Hooks directory location
- **WHEN** custom hooks are created
- **THEN** they SHALL be located in `hooks/` directory

#### Scenario: Hook naming convention
- **WHEN** creating a new hook
- **THEN** it SHALL be named `use-{feature}.ts` (e.g., `use-auth.ts`, `use-invoices.ts`)

---

### Requirement: TypeScript Types Organization
The system SHALL organize TypeScript types in a dedicated directory for centralized type definitions.

#### Scenario: Types directory location
- **WHEN** type definitions are created
- **THEN** they SHALL be located in `types/` directory

#### Scenario: Database types location
- **WHEN** Supabase types are generated
- **THEN** they SHALL be saved to `types/database.ts`

---

### Requirement: Environment Configuration
The system SHALL use environment variables with proper naming and validation.

#### Scenario: Environment file location
- **WHEN** setting up local development
- **THEN** environment variables SHALL be stored in `.env.local` at the `app/` root

#### Scenario: Environment variable naming
- **WHEN** defining environment variables
- **THEN** client-accessible variables SHALL use `NEXT_PUBLIC_` prefix

---

### Requirement: Path Aliases
The system SHALL use TypeScript path aliases for cleaner imports.

#### Scenario: Path alias configuration
- **WHEN** importing from project directories
- **THEN** aliases SHALL be configured: `@/components/*`, `@/lib/*`, `@/stores/*`, `@/hooks/*`, `@/types/*`

#### Scenario: Path alias usage
- **WHEN** a component imports from another module
- **THEN** it SHALL use `@/` prefix instead of relative paths (e.g., `import { Button } from '@/components/ui/button'`)
