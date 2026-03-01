import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import {
  getTransactionsAction,
  getTransactionAction,
  createTransactionAction,
  updateTransactionAction,
  deleteTransactionAction,
  getTransactionSummaryAction,
  type TransactionData,
} from '@/actions/transactions'
import type { CreateTransactionInput, UpdateTransactionInput, TransactionFilters } from '@/lib/validations/transaction'

/**
 * Transaction store state interface
 */
interface TransactionState {
  // Data state
  transactions: TransactionData[]
  selectedTransaction: TransactionData | null
  summary: {
    totalPaid: number
    transactionCount: number
    lastPaymentDate?: string
  } | null
  isLoading: boolean
  error: string | null

  // Pagination
  currentPage: number
  pageSize: number
  totalTransactions: number

  // Actions - Fetch transactions
  fetchTransactions: (filters?: Partial<TransactionFilters>) => Promise<void>
  fetchByInvoiceId: (invoiceId: string) => Promise<void>
  fetchSummary: (invoiceId: string) => Promise<void>

  // Actions - CRUD
  selectTransaction: (transaction: TransactionData | null) => void
  createTransaction: (data: CreateTransactionInput) => Promise<boolean>
  updateTransaction: (id: string, data: UpdateTransactionInput) => Promise<boolean>
  deleteTransaction: (id: string) => Promise<void>

  // Actions - Utility
  setCurrentPage: (page: number) => void
  setPageSize: (size: number) => void
  clearError: () => void
  reset: () => void
}

/**
 * Transaction Zustand Store
 *
 * Manages transaction state for payment tracking.
 * Uses persist middleware for caching transactions in localStorage.
 * Supports filtering by invoice, pagination, and summary calculations.
 *
 * @example
 * ```typescript
 * const { transactions, fetchByInvoiceId, createTransaction } = useTransactionStore()
 *
 * useEffect(() => {
 *   fetchByInvoiceId(invoiceId)
 * }, [invoiceId])
 * ```
 */
export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      // Initial state
      transactions: [],
      selectedTransaction: null,
      summary: null,
      isLoading: false,
      error: null,
      currentPage: 1,
      pageSize: 20,
      totalTransactions: 0,

      // Fetch transactions with optional filters
      fetchTransactions: async (filters?: Partial<TransactionFilters>) => {
        set({ isLoading: true, error: null })

        try {
          const { currentPage, pageSize } = get()
          const result = await getTransactionsAction({
            ...filters,
            page: currentPage,
            pageSize,
          })

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to fetch transactions')
          }

          const transactions: TransactionData[] = result.data || []

          set({
            transactions,
            totalTransactions: result.meta?.total || 0,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch transactions'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Fetch transactions for a specific invoice
      fetchByInvoiceId: async (invoiceId: string) => {
        set({ isLoading: true, error: null })

        try {
          const result = await getTransactionsAction({ invoice_id: invoiceId })

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to fetch transactions')
          }

          const transactions: TransactionData[] = result.data || []

          set({
            transactions,
            totalTransactions: result.meta?.total || 0,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch transactions'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Fetch transaction summary for an invoice
      fetchSummary: async (invoiceId: string) => {
        try {
          const result = await getTransactionSummaryAction(invoiceId)

          if (result.success && result.data) {
            set({ summary: result.data })
          }
        } catch (error) {
          console.error('Failed to fetch transaction summary:', error)
        }
      },

      // Select a transaction for viewing/editing
      selectTransaction: (transaction) => {
        set({ selectedTransaction: transaction })
      },

      // Create new transaction
      createTransaction: async (data: CreateTransactionInput) => {
        try {
          const result = await createTransactionAction(data)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to create transaction')
          }

          // Refresh transactions for the invoice
          if (data.invoice_id) {
            await get().fetchByInvoiceId(data.invoice_id)
            await get().fetchSummary(data.invoice_id)
          }

          return true
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create transaction'
          set({ error: errorMessage })
          return false
        }
      },

      // Update existing transaction
      updateTransaction: async (id: string, data: UpdateTransactionInput) => {
        try {
          const result = await updateTransactionAction(id, data)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to update transaction')
          }

          // Get the transaction to find invoice_id
          const transaction = get().transactions.find(t => t.id === id)
          if (transaction?.invoice_id) {
            await get().fetchByInvoiceId(transaction.invoice_id)
            await get().fetchSummary(transaction.invoice_id)
          }

          // Clear selection
          set({ selectedTransaction: null })

          return true
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update transaction'
          set({ error: errorMessage })
          return false
        }
      },

      // Delete transaction
      deleteTransaction: async (id: string) => {
        try {
          const result = await deleteTransactionAction(id)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to delete transaction')
          }

          // Get the transaction to find invoice_id before removing
          const transaction = get().transactions.find(t => t.id === id)
          const invoiceId = transaction?.invoice_id

          // Remove from store
          set((state) => ({
            transactions: state.transactions.filter((t) => t.id !== id),
            totalTransactions: state.totalTransactions - 1,
            selectedTransaction: state.selectedTransaction?.id === id ? null : state.selectedTransaction,
          }))

          // Refresh summary
          if (invoiceId) {
            await get().fetchSummary(invoiceId)
          }
        } catch (error) {
          console.error('Failed to delete transaction:', error)
          throw error
        }
      },

      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page })
        // Auto-fetch when page changes
        get().fetchTransactions()
      },

      // Set page size
      setPageSize: (size) => {
        set({ pageSize: size, currentPage: 1 })
        // Auto-fetch with new page size
        get().fetchTransactions()
      },

      // Clear error
      clearError: () => {
        set({ error: null })
      },

      // Reset store to initial state
      reset: () => {
        set({
          transactions: [],
          selectedTransaction: null,
          summary: null,
          isLoading: false,
          error: null,
          currentPage: 1,
          pageSize: 20,
          totalTransactions: 0,
        })
      },
    }),
    {
      name: 'transaction-storage',
      partialize: (state) => ({
        // Persist transactions cache and pagination preferences
        transactions: state.transactions,
        pageSize: state.pageSize,
      }),
    }
  )
)
