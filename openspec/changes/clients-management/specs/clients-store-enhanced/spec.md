## ADDED Requirements

### Requirement: Client Store State
The Zustand store SHALL manage the following state:

```typescript
interface ClientState {
  // Data
  clients: Client[]
  selectedClient: Client | null
  
  // Pagination
  currentPage: number
  pageSize: number
  totalClients: number
  
  // Search
  searchQuery: string
  
  // UI State
  isLoading: boolean
  error: string | null
}
```

#### Scenario: Initial state
- **WHEN** store is initialized
- **THEN** all fields have default values
- **AND** clients array is empty

#### Scenario: State reset
- **WHEN** user navigates away from clients page
- **THEN** state persists (cached)
- **AND** can be manually refreshed

### Requirement: Fetch Clients
The store SHALL provide action to fetch clients from the database.

#### Scenario: Fetch all clients
- **WHEN** `fetchClients()` is called
- **THEN** system fetches all clients for current user
- **AND** sorts by name alphabetically
- **AND** updates `clients` array

#### Scenario: Fetch with loading state
- **WHEN** fetch starts
- **THEN** `isLoading` is set to true
- **AND** when complete, `isLoading` is set to false

#### Scenario: Fetch with error handling
- **WHEN** fetch fails
- **THEN** `error` is set with message
- **AND** `isLoading` is set to false

#### Scenario: Fetch with pagination
- **WHEN** `fetchClients({ page, limit })` is called
- **THEN** system fetches only requested page
- **AND** updates `totalClients` count

### Requirement: Add Client
The store SHALL provide action to add a new client.

#### Scenario: Add client to store
- **WHEN** `addClient(clientData)` succeeds
- **THEN** new client is added to `clients` array
- **AND** `totalClients` is incremented
- **AND** returns the created client

#### Scenario: Add client optimistic update
- **WHEN** user adds client
- **THEN** client is added to store immediately
- **AND** server request is made in background
- **AND** rolled back on failure

### Requirement: Update Client
The store SHALL provide action to update an existing client.

#### Scenario: Update client in store
- **WHEN** `updateClient(id, clientData)` succeeds
- **THEN** client is updated in `clients` array
- **AND** if selected, `selectedClient` is also updated

#### Scenario: Update non-existent client
- **WHEN** updating a client that doesn't exist
- **THEN** action returns false
- **AND** store is not modified

### Requirement: Remove Client
The store SHALL provide action to remove a client.

#### Scenario: Remove client from store
- **WHEN** `removeClient(id)` succeeds
- **THEN** client is removed from `clients` array
- **AND** `totalClients` is decremented
- **AND** if selected, `selectedClient` is set to null

#### Scenario: Remove selected client
- **WHEN** deleted client is currently selected
- **THEN** `selectedClient` is set to null
- **AND** user is redirected to list

### Requirement: Select Client
The store SHALL provide action to select a client for viewing/editing.

#### Scenario: Select client
- **WHEN** `selectClient(client)` is called
- **THEN** `selectedClient` is set
- **AND** can be retrieved by components

#### Scenario: Deselect client
- **WHEN** `selectClient(null)` is called
- **THEN** `selectedClient` is set to null

### Requirement: Search Clients
The store SHALL provide search functionality.

#### Scenario: Set search query
- **WHEN** `setSearchQuery(query)` is called
- **THEN** `searchQuery` is updated
- **AND** filtered clients are returned

#### Scenario: Search with debounce
- **WHEN** user types in search
- **THEN** query is debounced (300ms)
- **AND** only latest query is executed

#### Scenario: Clear search
- **WHEN** `setSearchQuery('')` is called
- **THEN** search is cleared
- **AND** all clients are shown

### Requirement: Pagination
The store SHALL provide pagination state management.

#### Scenario: Set current page
- **WHEN** `setCurrentPage(page)` is called
- **THEN** `currentPage` is updated
- **AND** new page of clients is fetched

#### Scenario: Set page size
- **WHEN** `setPageSize(size)` is called
- **THEN** `pageSize` is updated
- **AND** `currentPage` is reset to 1
- **AND** clients are refetched

#### Scenario: Calculate total pages
- **WHEN** totalClients is 100 and pageSize is 20
- **THEN** totalPages is 5

### Requirement: Persist to localStorage
The store SHALL persist client cache to localStorage.

#### Scenario: Persist clients
- **WHEN** clients are fetched
- **THEN** they are saved to localStorage
- **AND** key is 'client-storage'

#### Scenario: Load from cache
- **WHEN** app is reloaded
- **THEN** clients are loaded from localStorage
- **AND** displayed immediately (faster UX)

#### Scenario: Cache expiration (Future)
- **WHEN** cache is older than 1 hour
- **THEN** system shows cached data
- **AND** refreshes in background

### Requirement: Loading States
The store SHALL manage loading states for all async operations.

#### Scenario: Set loading true
- **WHEN** async operation starts
- **THEN** `isLoading` is set to true

#### Scenario: Set loading false
- **WHEN** async operation completes
- **THEN** `isLoading` is set to false

#### Scenario: Multiple concurrent loads
- **WHEN** multiple operations are in progress
- **THEN** `isLoading` remains true until all complete

### Requirement: Error Handling
The store SHALL manage error states for all operations.

#### Scenario: Set error
- **WHEN** operation fails
- **THEN** `error` is set with message

#### Scenario: Clear error
- **WHEN** `clearError()` is called
- **THEN** `error` is set to null

#### Scenario: Error on multiple operations
- **WHEN** multiple operations fail
- **THEN** last error message is shown

### Requirement: Optimistic Updates
The store SHALL support optimistic updates for better UX.

#### Scenario: Optimistic add
- **WHEN** user adds client
- **THEN** client is added to store immediately
- **AND** server request is made
- **AND** rolled back on failure

#### Scenario: Optimistic update rollback
- **WHEN** update fails on server
- **THEN** client data is reverted
- **AND** error is shown to user

### Requirement: Store Actions API
The store SHALL expose the following actions:

```typescript
{
  // Data actions
  fetchClients: (filters?) => Promise<void>
  addClient: (data) => Promise<Client>
  updateClient: (id, data) => Promise<boolean>
  removeClient: (id) => Promise<void>
  
  // Selection
  selectClient: (client) => void
  
  // Pagination
  setCurrentPage: (page: number) => void
  setPageSize: (size: number) => void
  
  // Search
  setSearchQuery: (query: string) => void
  
  // UI State
  clearError: () => void
}
```

#### Scenario: All actions are available
- **WHEN** store is imported
- **THEN** all actions are accessible
- **AND** properly typed
