## 1. Setup and Validation

- [ ] 1.1 Verify existing `clients` table in Supabase
- [ ] 1.2 Verify RLS policies on clients table
- [ ] 1.3 Check existing `useClientStore` implementation
- [ ] 1.4 Review existing custom dialog component
- [ ] 1.5 Review invoice management patterns for reference

## 2. Server Actions Implementation

- [x] 2.1 Create `src/actions/clients.ts` file
- [x] 2.2 Implement `createClientAction` server action
- [x] 2.3 Implement `updateClientAction` server action
- [x] 2.4 Implement `deleteClientAction` server action
- [x] 2.5 Implement `getClientsAction` with pagination support
- [x] 2.6 Add Zod validation schemas for client operations
- [x] 2.7 Add error handling and auth checks to all actions

## 3. Client Store Enhancement

- [x] 3.1 Add pagination state (currentPage, pageSize, totalClients)
- [x] 3.2 Add search state (searchQuery)
- [x] 3.3 Implement `setCurrentPage` action
- [x] 3.4 Implement `setPageSize` action
- [x] 3.5 Implement `setSearchQuery` action
- [x] 3.6 Update `fetchClients` to support pagination and search
- [x] 3.7 Add optimistic update support
- [x] 3.8 Update persist configuration for localStorage
- [x] 3.9 Add TypeScript types for enhanced store

## 4. Client Form Component

- [x] 4.1 Create `src/components/clients/client-form.tsx`
- [x] 4.2 Implement form with React Hook Form
- [x] 4.3 Add Zod validation schema
- [x] 4.4 Create form fields (name, email, phone, company, address, taxId, notes)
- [x] 4.5 Add real-time validation (onBlur)
- [x] 4.6 Add error messages and accessibility labels
- [x] 4.7 Implement pre-fill for edit mode
- [x] 4.8 Add loading state during submit
- [ ] 4.9 Test form accessibility (keyboard nav, screen reader)

## 5. Add/Edit Dialog Component

- [x] 5.1 Create `src/components/clients/add-edit-client-dialog.tsx`
- [x] 5.2 Use custom-dialog component (not Radix)
- [x] 5.3 Integrate ClientForm component
- [x] 5.4 Handle add mode (empty form)
- [x] 5.5 Handle edit mode (pre-filled form)
- [x] 5.6 Add dialog header with dynamic title
- [x] 5.7 Implement cancel/close functionality
- [x] 5.8 Handle save success callback
- [ ] 5.9 Test dialog on mobile and desktop

## 6. Client Actions Menu Component

- [x] 6.1 Create `src/components/clients/client-actions-menu.tsx`
- [x] 6.2 Use custom dropdown-menu component
- [x] 6.3 Add View action
- [x] 6.4 Add Edit action
- [x] 6.5 Add Delete action
- [x] 6.6 Add event handlers (onView, onEdit, onDelete)
- [ ] 6.7 Test dropdown positioning
- [ ] 6.8 Test on mobile and desktop

## 7. Delete Confirmation Dialog

- [x] 7.1 Create `src/components/clients/delete-confirmation-dialog.tsx`
- [x] 7.2 Display client name being deleted
- [x] 7.3 Show warning if client has invoices
- [x] 7.4 Add confirm and cancel buttons
- [x] 7.5 Handle delete action callback
- [ ] 7.6 Test with various scenarios

## 8. Client Table Component (Desktop)

- [x] 8.1 Create `src/components/clients/client-table.tsx`
- [x] 8.2 Define table columns (Name, Email, Phone, Company, Actions)
- [x] 8.3 Use existing Table components from shadcn/ui
- [x] 8.4 Add ClientActionsMenu to each row
- [ ] 8.5 Add sorting indicators (if sorting implemented)
- [x] 8.6 Add hover effects on rows
- [ ] 8.7 Test with various data scenarios
- [ ] 8.8 Test accessibility (table headers, row selection)

## 9. Client Card Component (Mobile)

- [x] 9.1 Create `src/components/clients/client-card.tsx`
- [x] 9.2 Display essential info (Name, Email, Phone)
- [x] 9.3 Add action buttons (View, Edit, Delete)
- [x] 9.4 Use Card component from shadcn/ui
- [x] 9.5 Add responsive layout
- [ ] 9.6 Test on various mobile screen sizes
- [ ] 9.7 Test touch interactions

## 10. Client List Component

- [x] 10.1 Create `src/components/clients/client-list.tsx`
- [x] 10.2 Integrate ClientTable (desktop) and ClientCard (mobile)
- [x] 10.3 Add search input with debounce
- [x] 10.4 Integrate with client store
- [x] 10.5 Implement loading skeletons
- [x] 10.6 Implement empty state with CTA
- [x] 10.7 Implement error state with retry
- [x] 10.8 Add "Add Client" button
- [x] 10.9 Handle responsive switching (table/cards)
- [ ] 10.10 Test search functionality
- [ ] 10.11 Test pagination integration

## 11. Pagination Component

- [x] 11.1 Create `src/components/clients/client-pagination.tsx`
- [x] 11.2 Use existing Pagination components from shadcn/ui
- [x] 11.3 Add Previous/Next buttons
- [x] 11.4 Add page number buttons
- [x] 11.5 Show current page and total pages
- [x] 11.6 Disable buttons at boundaries
- [x] 11.7 Integrate with client store
- [ ] 11.8 Test navigation
- [ ] 11.9 Test with edge cases (first page, last page)

## 12. Clients Page Integration

- [x] 12.1 Update `app/(dashboard)/clients/page.tsx`
- [x] 12.2 Add page header (title, description)
- [x] 12.3 Integrate ClientList component
- [x] 12.4 Integrate AddEditClientDialog
- [x] 12.5 Integrate DeleteConfirmationDialog
- [x] 12.6 Add Suspense boundaries for loading
- [x] 12.7 Add error boundary
- [ ] 12.8 Test full page flow

## 13. Navigation Integration

- [x] 13.1 Add "Clients" item to Sidebar component
- [x] 13.2 Add Clients icon (Users or UserCheck)
- [x] 13.3 Add active state highlighting
- [ ] 13.4 Test navigation from all pages
- [ ] 13.5 Test mobile sidebar

## 14. Testing and Polish

- [ ] 14.1 Test create client flow
- [ ] 14.2 Test edit client flow
- [ ] 14.3 Test delete client flow
- [ ] 14.4 Test search functionality
- [ ] 14.5 Test pagination
- [ ] 14.6 Test responsive design (mobile, tablet, desktop)
- [ ] 14.7 Test loading states
- [ ] 14.8 Test error states
- [ ] 14.9 Test empty states
- [ ] 14.10 Test accessibility (keyboard, screen reader)
- [ ] 14.11 Test dark theme compatibility
- [ ] 14.12 Fix any visual bugs
- [ ] 14.13 Run ESLint and fix warnings
- [ ] 14.14 Run TypeScript type check
- [ ] 14.15 Test with real Supabase backend

## 15. Documentation

- [ ] 15.1 Add JSDoc comments to components
- [ ] 15.2 Add usage examples
- [ ] 15.3 Update CHANGELOG.md
- [ ] 15.4 Document any new patterns or conventions
