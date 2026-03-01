## Why

The project currently has no UI component library, requiring all components to be built from scratch. This slows down development and creates inconsistency. Installing shadcn/ui will provide 40+ pre-built, accessible, customizable components that follow our design system, accelerating UI development for the dashboard, forms, and all user-facing features.

## What Changes

- **shadcn/ui Installation**: Initialize shadcn/ui using the CLI (`npx shadcn@latest init`)
- **Component Installation**: Add essential UI components (Button, Input, Card, Table, Dialog, Form, Label, Select, Badge, Skeleton, Toast)
- **Design Token Configuration**: Configure `components.json` with dark theme, blue primary color (#2b8cee), and Inter font
- **Tailwind CSS Integration**: Ensure Tailwind v4 utilities work seamlessly with shadcn components
- **Component Import Paths**: Set up `@/components/ui/` alias for clean imports
- **Documentation**: Add component usage guide to README

## Capabilities

### New Capabilities
- `shadcn-ui-integration`: shadcn/ui CLI initialization, component library setup, design token configuration, Tailwind integration
- `ui-components`: Pre-built UI components (Button, Input, Card, Table, Dialog, Form, Label, Select, Badge, Skeleton, Toast) with consistent styling

### Modified Capabilities
- *(None - this is additive, no existing requirements are changing)*

## Impact

**Affected Systems:**
- `components/ui/` directory will be populated with shadcn/ui components
- `components.json` configuration file created at project root
- Tailwind CSS configuration may be updated for shadcn compatibility
- All future UI development will use shadcn/ui components instead of custom implementations

**Dependencies:**
- Requires foundation architecture to be complete (✅ archived: 2026-02-25-foundation-architecture)
- Requires Next.js 15+ App Router (✅ already installed)
- Requires Tailwind CSS 4.x (✅ already installed)

**Future Changes Unlocked:**
- Login/Signup page implementation with proper form components
- Dashboard with metric cards, charts, and data tables
- Invoice creation form with input fields, dropdowns, and buttons
- Client management with table views and dialogs
- Settings page with form controls

**Security Considerations:**
- shadcn/ui components are copied into the project (not npm dependencies)
- Full control over component code and security audits
- No third-party runtime dependencies beyond Radix UI primitives

**Breaking Changes:**
- None - this is additive infrastructure
