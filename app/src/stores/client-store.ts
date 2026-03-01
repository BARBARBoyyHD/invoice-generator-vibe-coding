import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import { getClientsAction, createClientAction, updateClientAction, deleteClientAction } from '@/actions/clients'
import type { Client } from '@/lib/validations/client'

/**
 * Client store state interface
 */
interface ClientState {
  // Data state
  clients: Client[]
  selectedClient: Client | null
  isLoading: boolean
  error: string | null

  // Pagination
  currentPage: number
  pageSize: number
  totalClients: number

  // Search
  searchQuery: string

  // Actions
  fetchClients: (page?: number, searchQuery?: string) => Promise<void>
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Client | null>
  updateClient: (id: string, client: Partial<Client>) => Promise<boolean>
  removeClient: (id: string) => Promise<void>
  selectClient: (client: Client | null) => void
  setCurrentPage: (page: number) => void
  setPageSize: (size: number) => void
  setSearchQuery: (query: string) => void
  clearError: () => void
}

/**
 * Client Zustand Store
 *
 * Manages client list state for auto-fill in invoice forms and client management.
 * Uses persist middleware for caching.
 * Supports pagination and search.
 */
export const useClientStore = create<ClientState>()(
  persist(
    (set, get) => ({
      // Initial state
      clients: [],
      selectedClient: null,
      isLoading: false,
      error: null,
      currentPage: 1,
      pageSize: 20,
      totalClients: 0,
      searchQuery: '',

      // Fetch all clients with pagination and search
      fetchClients: async (page = 1, searchQuery) => {
        set({ isLoading: true, error: null })

        try {
          const query = searchQuery ?? get().searchQuery
          const result = await getClientsAction(page, get().pageSize, query)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to fetch clients')
          }

          const clients: Client[] = (result.data?.clients || []).map((row) => ({
            id: row.id,
            name: row.name,
            email: row.email,
            company: row.company,
            address: row.address,
            phone: row.phone,
            taxId: row.taxId,
            notes: row.notes,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }))

          set({
            clients,
            totalClients: result.data?.total || 0,
            currentPage: page,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch clients'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Add new client
      addClient: async (clientData) => {
        try {
          const result = await createClientAction(clientData)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to add client')
          }

          const newClient: Client = {
            id: result.data!.id,
            name: result.data!.name,
            email: result.data!.email,
            company: result.data!.company,
            address: result.data!.address,
            phone: result.data!.phone,
            taxId: result.data!.taxId,
            notes: result.data!.notes,
            createdAt: result.data!.createdAt,
            updatedAt: result.data!.updatedAt,
          }

          // Add to store
          set((state) => ({
            clients: [...state.clients, newClient],
            totalClients: state.totalClients + 1,
          }))

          return newClient
        } catch (error) {
          console.error('Failed to add client:', error)
          return null
        }
      },

      // Update client
      updateClient: async (id, clientData) => {
        try {
          const result = await updateClientAction(id, clientData as any)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to update client')
          }

          const updatedClient: Client = {
            id: result.data!.id,
            name: result.data!.name,
            email: result.data!.email,
            company: result.data!.company,
            address: result.data!.address,
            phone: result.data!.phone,
            taxId: result.data!.taxId,
            notes: result.data!.notes,
            createdAt: result.data!.createdAt,
            updatedAt: result.data!.updatedAt,
          }

          // Update in store
          set((state) => ({
            clients: state.clients.map((client) =>
              client.id === id ? { ...client, ...updatedClient } : client
            ),
            selectedClient: state.selectedClient?.id === id ? { ...state.selectedClient, ...updatedClient } : state.selectedClient,
          }))

          return true
        } catch (error) {
          console.error('Failed to update client:', error)
          return false
        }
      },

      // Remove client
      removeClient: async (id) => {
        try {
          const result = await deleteClientAction(id)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to delete client')
          }

          // Remove from store
          set((state) => ({
            clients: state.clients.filter((client) => client.id !== id),
            totalClients: state.totalClients - 1,
            selectedClient: state.selectedClient?.id === id ? null : state.selectedClient,
          }))
        } catch (error) {
          console.error('Failed to delete client:', error)
          throw error
        }
      },

      // Select client
      selectClient: (client) => {
        set({ selectedClient: client })
      },

      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page })
        // Auto-fetch when page changes
        get().fetchClients(page)
      },

      // Set page size
      setPageSize: (size) => {
        set({ pageSize: size, currentPage: 1 })
        // Auto-fetch with new page size
        get().fetchClients(1)
      },

      // Set search query
      setSearchQuery: (query) => {
        set({ searchQuery: query })
        // Auto-fetch with new search query (debounced in component)
        get().fetchClients(1, query)
      },

      // Clear error
      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'client-storage',
      partialize: (state) => ({
        // Persist clients cache and pagination preferences
        clients: state.clients,
        pageSize: state.pageSize,
        searchQuery: state.searchQuery,
      }),
    }
  )
)
