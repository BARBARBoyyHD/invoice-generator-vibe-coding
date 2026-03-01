import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import { InvoiceFormData, InvoiceFilters, InvoiceStatus, PaymentType } from '@/lib/validations/invoice'

/**
 * Invoice data with database fields
 */
export interface Invoice {
  id: string
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  clientId?: string
  clientName: string
  clientEmail?: string
  clientAddress?: string
  clientPhone?: string
  items: Array<{
    id?: string
    description: string
    quantity: number
    rate: number
  }>
  subtotal: number
  taxRate: number
  taxAmount: number
  useDpPercentage: boolean
  dpPercentage: number
  dpFixedAmount: number
  dpAmount: number
  total: number
  amount_paid?: number
  balance_due?: number
  status: InvoiceStatus
  paymentTerms?: string
  notes?: string
  paymentType?: PaymentType
  createdAt: string
  updatedAt: string
}

/**
 * Invoice store state interface
 */
interface InvoiceState {
  // Data state
  invoices: Invoice[]
  selectedInvoice: Invoice | null
  isLoading: boolean
  error: string | null

  // Pagination
  currentPage: number
  pageSize: number
  totalInvoices: number

  // Actions
  fetchInvoices: (filters?: Partial<InvoiceFilters>) => Promise<void>
  selectInvoice: (invoice: Invoice | null) => void
  addInvoice: (invoice: Invoice) => void
  updateInvoice: (invoice: Invoice) => void
  removeInvoice: (id: string) => void
  setCurrentPage: (page: number) => void
  setPageSize: (size: number) => void
  clearError: () => void
}

/**
 * Invoice Zustand Store
 *
 * Manages invoice list state, caching, and selection.
 * Uses persist middleware for caching invoices in localStorage.
 *
 * @example
 * ```typescript
 * const { invoices, fetchInvoices, selectInvoice } = useInvoiceStore()
 *
 * useEffect(() => {
 *   fetchInvoices()
 * }, [])
 * ```
 */
export const useInvoiceStore = create<InvoiceState>()(
  persist(
    (set, get) => ({
      // Initial state
      invoices: [],
      selectedInvoice: null,
      isLoading: false,
      error: null,
      currentPage: 1,
      pageSize: 20,
      totalInvoices: 0,

      // Fetch invoices with optional filters
      fetchInvoices: async (filters?: Partial<InvoiceFilters>) => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { currentPage, pageSize } = get()

          // Build query
          let query = supabase
            .from('invoices')
            .select('*', { count: 'exact' })

          // Apply filters
          if (filters?.status && filters.status.length > 0) {
            query = query.in('status', filters.status)
          }

          if (filters?.clientId) {
            query = query.eq('client_id', filters.clientId)
          }

          if (filters?.dateFrom) {
            query = query.gte('created_at', filters.dateFrom)
          }

          if (filters?.dateTo) {
            query = query.lte('created_at', filters.dateTo)
          }

          if (filters?.search) {
            // Search in invoice_number and client_name
            query = query.or(`invoice_number.ilike.%${filters.search}%,client_name.ilike.%${filters.search}%`)
          }

          // Apply sorting
          const sortBy = filters?.sortBy || 'created_at'
          const sortOrder = filters?.sortOrder || 'desc'
          query = query.order(sortBy, { ascending: sortOrder === 'asc' })

          // Apply pagination
          const from = (currentPage - 1) * pageSize
          const to = from + pageSize - 1
          query = query.range(from, to)

          const { data, error, count } = await query

          if (error) throw error

          // Transform data
          const invoices: Invoice[] = (data || []).map((row: any) => {
            // Calculate totals from items on the frontend
            const items = row.items || []
            const calculatedSubtotal = items.reduce(
              (sum: number, item: any) => sum + (item.quantity * item.rate),
              0
            )
            const calculatedTaxAmount = calculatedSubtotal * ((row.tax_rate || 0) / 100)
            const calculatedDP = row.dp_amount || 0
            const calculatedTotal = calculatedSubtotal + calculatedTaxAmount - calculatedDP
            const amountPaid = row.amount_paid || 0

            return {
              id: row.id,
              invoiceNumber: row.invoice_number,
              invoiceDate: row.created_at, // Uses created_at as invoice date
              dueDate: row.due_date,
              clientId: row.client_id,
              clientName: row.client_name,
              clientEmail: row.client_email,
              clientAddress: row.client_address,
              clientPhone: row.client_phone,
              items: items,
              subtotal: calculatedSubtotal,
              taxRate: row.tax_rate || 0,
              taxAmount: calculatedTaxAmount,
              useDpPercentage: row.use_dp_percentage || false,
              dpPercentage: row.dp_percentage || 0,
              dpFixedAmount: row.dp_fixed_amount || 0,
              dpAmount: calculatedDP,
              total: calculatedTotal,
              amount_paid: amountPaid,
              balance_due: calculatedTotal - amountPaid,
              status: row.status,
              paymentTerms: row.payment_terms,
              notes: row.notes,
              paymentType: row.payment_type || 'full',
              createdAt: row.created_at,
              updatedAt: row.updated_at,
            }
          })

          set({
            invoices,
            totalInvoices: count || 0,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch invoices'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Select an invoice for viewing/editing
      selectInvoice: (invoice) => {
        set({ selectedInvoice: invoice })
      },

      // Add new invoice to store
      addInvoice: (invoice) => {
        set((state) => ({
          invoices: [invoice, ...state.invoices],
          totalInvoices: state.totalInvoices + 1,
        }))
      },

      // Update existing invoice in store
      updateInvoice: (invoice) => {
        set((state) => ({
          invoices: state.invoices.map((inv) =>
            inv.id === invoice.id ? invoice : inv
          ),
          selectedInvoice: state.selectedInvoice?.id === invoice.id ? invoice : state.selectedInvoice,
        }))
      },

      // Remove invoice from store
      removeInvoice: (id) => {
        set((state) => ({
          invoices: state.invoices.filter((inv) => inv.id !== id),
          totalInvoices: state.totalInvoices - 1,
          selectedInvoice: state.selectedInvoice?.id === id ? null : state.selectedInvoice,
        }))
      },

      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page })
      },

      // Set page size
      setPageSize: (size) => {
        set({ pageSize: size, currentPage: 1 }) // Reset to first page when changing size
      },

      // Clear error state
      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'invoice-storage',
      partialize: (state) => ({
        // Persist invoices cache and pagination preferences
        invoices: state.invoices,
        pageSize: state.pageSize,
      }),
    }
  )
)
