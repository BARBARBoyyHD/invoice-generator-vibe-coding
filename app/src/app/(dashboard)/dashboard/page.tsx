'use client'

import { useEffect } from 'react'
import { useDashboard } from '@/hooks/use-dashboard'
import { DateRangeFilter } from '@/components/dashboard/date-range-filter'
import { MetricsCards } from '@/components/dashboard/metrics-cards'
import { RevenueChart } from '@/components/dashboard/revenue-chart'
import { PaymentStatusChart } from '@/components/dashboard/payment-status-chart'
import { RecentInvoices } from '@/components/dashboard/recent-invoices'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function DashboardPage() {
  const { fetchMetrics, error, isLoading } = useDashboard()

  useEffect(() => {
    fetchMetrics()
  }, [fetchMetrics])

  return (
    <div className="space-y-6">
      {/* Date Range Filter */}
      <DateRangeFilter />

      {/* Error State */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
      )}

      {/* Metrics Cards */}
      <MetricsCards />

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <PaymentStatusChart />
      </div>

      {/* Recent Invoices */}
      <RecentInvoices />
    </div>
  )
}
