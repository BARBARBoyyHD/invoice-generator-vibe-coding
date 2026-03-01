import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database'

/**
 * Date range types for dashboard filtering
 */
export type DateRangeType =
  | 'this_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | { type: 'custom'; start: string; end: string }

/**
 * Dashboard metrics interface
 */
export interface DashboardMetrics {
  totalRevenue: number
  paidRevenue: number
  pendingRevenue: number
  overdueRevenue: number
  totalInvoices: number
  paidInvoices: number
  pendingInvoices: number
  overdueInvoices: number
}

/**
 * Monthly revenue data point
 */
export interface MonthlyRevenueData {
  month: string
  revenue: number
  invoiceCount: number
}

/**
 * Payment status data point
 */
export interface PaymentStatusData {
  status: 'paid' | 'pending' | 'overdue'
  count: number
  revenue: number
  percentage: number
}

/**
 * Recent invoice data
 */
export interface RecentInvoiceData {
  id: string
  invoiceNumber: string
  clientName: string
  amount: number
  status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled'
  dueDate: string | null
  createdAt: string
}

/**
 * Dashboard store state interface
 */
interface DashboardState {
  // Data state
  metrics: DashboardMetrics | null
  monthlyData: MonthlyRevenueData[]
  statusData: PaymentStatusData[]
  recentInvoices: RecentInvoiceData[]

  // UI state
  isLoading: boolean
  error: string | null
  dateRange: DateRangeType

  // Actions
  fetchMetrics: () => Promise<void>
  setDateRange: (range: DateRangeType) => void
  refreshDashboard: () => Promise<void>
  clearError: () => void
}

/**
 * Get date range based on selected option
 */
function getDateRange(range: DateRangeType): { start: string; end: string } {
  const now = new Date()
  let start: Date
  let end: Date = now

  if (typeof range === 'string') {
    switch (range) {
      case 'this_month':
        start = new Date(now.getFullYear(), now.getMonth(), 1)
        break
      case 'last_3_months':
        start = new Date(now.getFullYear(), now.getMonth() - 2, 1)
        break
      case 'last_6_months':
        start = new Date(now.getFullYear(), now.getMonth() - 5, 1)
        break
      case 'this_year':
        start = new Date(now.getFullYear(), 0, 1)
        break
      default:
        start = new Date(now.getFullYear(), now.getMonth(), 1)
    }
  } else {
    start = new Date(range.start)
    end = new Date(range.end)
  }

  return {
    start: start.toISOString(),
    end: end.toISOString(),
  }
}

/**
 * Dashboard Zustand Store
 *
 * Manages dashboard state, data fetching, and filtering.
 * Uses persist middleware to remember date range preference.
 *
 * @example
 * ```typescript
 * const { metrics, monthlyData, fetchMetrics, setDateRange } = useDashboardStore()
 *
 * useEffect(() => {
 *   fetchMetrics()
 * }, [dateRange])
 * ```
 */
export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // Initial state
      metrics: null,
      monthlyData: [],
      statusData: [],
      recentInvoices: [],
      isLoading: false,
      error: null,
      dateRange: 'this_month' as DateRangeType,

      // Fetch metrics and all dashboard data
      fetchMetrics: async () => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { dateRange } = get()
          const { start, end } = getDateRange(dateRange)

          console.log('[Dashboard] Fetching metrics with date range:', dateRange, start, end)

          // Fetch all invoices (for metrics calculation)
          const { data: allInvoices, error: invoicesError } = await supabase
            .from('invoices')
            .select(`
              id,
              invoice_number,
              client_name,
              total,
              status,
              due_date,
              created_at,
              amount_paid
            `)
            .order('created_at', { ascending: false })

          console.log('[Dashboard] Invoices query result:', {
            count: allInvoices?.length,
            error: invoicesError,
            sample: allInvoices?.[0],
          })

          if (invoicesError) {
            console.error('[Dashboard] Invoice fetch error:', invoicesError)
            throw invoicesError
          }

          // Fetch all transactions for paid amount calculation
          const { data: allTransactions } = await supabase
            .from('transactions')
            .select(`
              id,
              invoice_id,
              amount,
              payment_date,
              created_at
            `)
            .gte('created_at', start)
            .lte('created_at', end)

          const invoices = (allInvoices || []) as unknown as {
            id?: string
            invoice_number?: string
            client_name?: string
            total?: number
            status?: string
            due_date?: string | null
            created_at?: string
            amount_paid?: number
          }[]

          const transactions = (allTransactions || []) as unknown as {
            invoice_id?: string
            amount?: number
            payment_date?: string
          }[]

          // Calculate metrics from invoices
          const now = new Date()
          let totalRevenue = 0
          let paidRevenue = 0
          let pendingRevenue = 0
          let overdueRevenue = 0
          let totalInvoices = 0
          let paidInvoices = 0
          let pendingInvoices = 0
          let overdueInvoices = 0

          invoices.forEach((invoice) => {
            const invoiceTotal = invoice.total || 0
            const invoiceStatus = invoice.status
            const dueDate = invoice.due_date ? new Date(invoice.due_date) : null

            totalRevenue += invoiceTotal
            totalInvoices += 1

            if (invoiceStatus === 'paid') {
              paidRevenue += invoiceTotal
              paidInvoices += 1
            } else if (invoiceStatus === 'pending') {
              pendingRevenue += invoiceTotal
              pendingInvoices += 1
            } else if (invoiceStatus === 'overdue' || (dueDate && dueDate < now && invoiceStatus !== 'paid')) {
              overdueRevenue += invoiceTotal
              overdueInvoices += 1
            }
          })

          // Calculate monthly revenue data
          const monthlyMap = new Map<string, { revenue: number; count: number }>()
          invoices.forEach((invoice) => {
            const createdAt = invoice.created_at ? new Date(invoice.created_at) : null
            if (!createdAt) return

            // Only include invoices within date range
            if (createdAt < new Date(start) || createdAt > new Date(end)) return

            const monthKey = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`
            const existing = monthlyMap.get(monthKey) || { revenue: 0, count: 0 }
            existing.revenue += invoice.total || 0
            existing.count += 1
            monthlyMap.set(monthKey, existing)
          })

          // Convert monthly map to array and sort
          const monthlyDataArray = Array.from(monthlyMap.entries())
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([monthKey, data]) => {
              const [year, month] = monthKey.split('-')
              const date = new Date(parseInt(year), parseInt(month) - 1)
              return {
                month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
                revenue: data.revenue,
                invoiceCount: data.count,
              }
            })

          // Calculate payment status distribution
          const statusData: PaymentStatusData[] = [
            {
              status: 'paid',
              count: paidInvoices,
              revenue: paidRevenue,
              percentage: 0,
            },
            {
              status: 'pending',
              count: pendingInvoices,
              revenue: pendingRevenue,
              percentage: 0,
            },
            {
              status: 'overdue',
              count: overdueInvoices,
              revenue: overdueRevenue,
              percentage: 0,
            },
          ]

          // Calculate percentages
          const total = statusData.reduce((sum, s) => sum + s.count, 0)
          statusData.forEach(s => {
            s.percentage = total > 0 ? (s.count / total) * 100 : 0
          })

          // Transform recent invoices (top 10)
          const transformedInvoices: RecentInvoiceData[] = invoices.slice(0, 10).map(inv => ({
            id: inv.id || '',
            invoiceNumber: inv.invoice_number || '',
            clientName: inv.client_name || '',
            amount: inv.total || 0,
            status: inv.status as any,
            dueDate: inv.due_date ?? null,
            createdAt: inv.created_at || '',
          }))

          // Update state
          set({
            metrics: {
              totalRevenue,
              paidRevenue,
              pendingRevenue,
              overdueRevenue,
              totalInvoices,
              paidInvoices,
              pendingInvoices,
              overdueInvoices,
            },
            monthlyData: monthlyDataArray,
            statusData,
            recentInvoices: transformedInvoices,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch dashboard data'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Set date range and trigger refresh
      setDateRange: (dateRange) => {
        set({ dateRange })
        // Auto-refresh when date range changes
        get().fetchMetrics()
      },

      // Refresh all dashboard data
      refreshDashboard: async () => {
        await get().fetchMetrics()
      },

      // Clear error state
      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({
        // Only persist date range preference
        dateRange: state.dateRange,
      }),
    }
  )
)
