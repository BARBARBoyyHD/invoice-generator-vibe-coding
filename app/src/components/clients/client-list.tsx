'use client'

import { useEffect, useState, useCallback } from 'react'
import { useClientStore } from '@/stores/client-store'
import { ClientTable } from './client-table'
import { ClientCard } from './client-card'
import { ClientPagination } from './client-pagination'
import { AddEditClientDialog } from './add-edit-client-dialog'
import { DeleteConfirmationDialog } from './delete-confirmation-dialog'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Input } from '@/components/ui/input'
import { Plus, Search, UserPlus } from 'lucide-react'
import type { Client } from '@/lib/validations/client'

/**
 * Client List Component
 *
 * Main container for displaying client list.
 * Responsive: shows table on desktop, cards on mobile.
 *
 * Features:
 * - Search functionality with debounce
 * - Loading skeletons
 * - Empty state with CTA
 * - Responsive layout
 * - Add/Edit/Delete dialogs
 * - Pagination integration
 */
export function ClientList() {
  const {
    clients,
    isLoading,
    error,
    fetchClients,
    setSearchQuery,
    addClient,
    updateClient,
    removeClient,
    currentPage,
    pageSize,
    totalClients,
    setCurrentPage,
  } = useClientStore()

  const [searchTerm, setSearchTerm] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create')

  // Calculate total pages
  const totalPages = Math.ceil(totalClients / pageSize)

  // Fetch clients on mount
  useEffect(() => {
    fetchClients()
  }, [fetchClients])

  // Debug: Log current state
  useEffect(() => {
    console.log('ClientList state:', {
      clients: clients.length,
      isLoading,
      error,
      currentPage,
      totalClients,
      totalPages: Math.ceil(totalClients / pageSize),
    })
  }, [clients, isLoading, error, currentPage, totalClients, pageSize])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchTerm)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm, setSearchQuery])

  // Handle view client
  const handleView = useCallback((client: Client) => {
    // For now, just log - can be enhanced to show client details page
    console.log('View client:', client)
  }, [])

  // Handle edit client
  const handleEdit = useCallback((client: Client) => {
    setSelectedClient(client)
    setDialogMode('edit')
    setDialogOpen(true)
  }, [])

  // Handle create new client
  const handleCreate = useCallback(() => {
    setSelectedClient(null)
    setDialogMode('create')
    setDialogOpen(true)
  }, [])

  // Handle delete client
  const handleDelete = useCallback((client: Client) => {
    setSelectedClient(client)
    setDeleteDialogOpen(true)
  }, [])

  // Handle delete confirmation
  const handleDeleteConfirm = useCallback(async (clientId: string) => {
    await removeClient(clientId)
    setDeleteDialogOpen(false)
    setSelectedClient(null)
  }, [removeClient])

  // Handle dialog success
  const handleDialogSuccess = useCallback(async () => {
    await fetchClients()
  }, [fetchClients])

  // Loading state
  if (isLoading && clients.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  // Empty state
  if (!isLoading && clients.length === 0 && !searchTerm) {
    return (
      <>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <UserPlus className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No clients yet</h3>
          <p className="text-muted-foreground mb-6 max-w-md">
            Add your first client to start building your client database. You can add clients individually or import them in bulk.
          </p>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Client
          </Button>
        </div>

        {/* Add/Edit Dialog */}
        <AddEditClientDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          client={selectedClient}
          mode={dialogMode}
          onSuccess={handleDialogSuccess}
        />

        {/* Delete Confirmation Dialog */}
        <DeleteConfirmationDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          client={selectedClient}
          onDelete={handleDeleteConfirm}
        />
      </>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Clients</h2>
          <p className="text-sm text-muted-foreground">
            {clients.length} client{clients.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          New Client
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search clients by name, email, or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block">
        <ClientTable
          clients={clients}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid gap-4">
        {clients.map((client) => (
          <ClientCard
            key={client.id}
            client={client}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Pagination */}
      <ClientPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Add/Edit Dialog */}
      <AddEditClientDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        client={selectedClient}
        mode={dialogMode}
        onSuccess={handleDialogSuccess}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        client={selectedClient}
        onDelete={handleDeleteConfirm}
      />
    </div>
  )
}
