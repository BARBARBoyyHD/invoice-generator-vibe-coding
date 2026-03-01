## Why

Freelancers need to manage recurring clients efficiently, but the current app only allows adding clients during invoice creation. This creates friction when users want to pre-populate their client list, manage client information centrally, or onboard clients in bulk before creating invoices.

## What Changes

- Add dedicated Clients management page at `/clients` route
- Implement full CRUD operations for clients (Create, Read, Update, Delete)
- Add client list view with responsive design (table on desktop, cards on mobile)
- Implement search and filter functionality for client list
- Add pagination for client list (20 clients per page)
- Create reusable client form component for add/edit operations
- Add delete confirmation dialog to prevent accidental deletions
- Enhance existing client-store with pagination and search state management
- Integrate client management with existing invoice creation flow

## Capabilities

### New Capabilities
- `clients-crud`: Create, read, update, delete client operations with validation
- `clients-list-ui`: Responsive client list with table/cards, search, pagination
- `clients-form`: Reusable form component with validation for add/edit operations
- `clients-store-enhanced`: Enhanced Zustand store with pagination and search state

### Modified Capabilities
- None (this is a new feature, no existing capabilities are modified)

## Impact

- **New Routes**: `/clients` page added to dashboard layout
- **New Components**: ClientList, ClientTable, ClientCard, ClientActionsMenu, AddEditClientDialog, ClientForm
- **New Server Actions**: createClient, updateClient, deleteClient, getClients
- **Modified Store**: `src/stores/client-store.ts` enhanced with pagination and search
- **Database**: Uses existing `clients` table (already exists in schema)
- **Navigation**: Sidebar gets new "Clients" menu item
- **Dependencies**: No new external dependencies required
