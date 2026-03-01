import { useEffect, useCallback } from 'react'
import { useDashboardStore, type DateRangeType, type DashboardMetrics, type MonthlyRevenueData, type PaymentStatusData, type RecentInvoiceData } from '@/stores/dashboard-store'

/**
 * Dashboard hook return type
 */
interface UseDashboardReturn {
  // Data
  metrics: DashboardMetrics | null
  monthlyData: MonthlyRevenueData[]
  statusData: PaymentStatusData[]
  recentInvoices: RecentInvoiceData[]

  // State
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
 * Dashboard Hook
 *
 * Provides access to dashboard data and actions.
 * Wraps dashboard-store with error handling and loading state management.
 *
 * @example
 * ```typescript
 * const { metrics, monthlyData, isLoading, setDateRange } = useDashboard()
 *
 * useEffect(() => {
 *   fetchMetrics()
 * }, [])
 * ```
 */
export function useDashboard(): UseDashboardReturn {
  const {
    metrics,
    monthlyData,
    statusData,
    recentInvoices,
    isLoading,
    error,
    dateRange,
    fetchMetrics: storeFetchMetrics,
    setDateRange: storeSetDateRange,
    refreshDashboard: storeRefreshDashboard,
    clearError: storeClearError,
  } = useDashboardStore()

  // Wrap fetchMetrics with error handling
  const fetchMetrics = useCallback(async () => {
    try {
      await storeFetchMetrics()
    } catch (error) {
      console.error('Dashboard fetch error:', error)
    }
  }, [storeFetchMetrics])

  // Wrap refreshDashboard with error handling
  const refreshDashboard = useCallback(async () => {
    try {
      await storeRefreshDashboard()
    } catch (error) {
      console.error('Dashboard refresh error:', error)
    }
  }, [storeRefreshDashboard])

  // Wrap setDateRange
  const setDateRange = useCallback((range: DateRangeType) => {
    storeSetDateRange(range)
  }, [storeSetDateRange])

  // Wrap clearError
  const clearError = useCallback(() => {
    storeClearError()
  }, [storeClearError])

  return {
    // Data
    metrics,
    monthlyData,
    statusData,
    recentInvoices,

    // State
    isLoading,
    error,
    dateRange,

    // Actions
    fetchMetrics,
    setDateRange,
    refreshDashboard,
    clearError,
  }
}
