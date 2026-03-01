import { Suspense } from 'react'
import { InvoiceList } from '@/components/invoices/invoice-list/invoice-list'
import { InvoiceFilters } from '@/components/invoices/invoice-list/invoice-filters'
import { InvoicePagination } from '@/components/invoices/invoice-list/invoice-pagination'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Invoices List Page
 * 
 * Main invoice management page with:
 * - Invoice list (table on desktop, cards on mobile)
 * - Filters (status, date range, search)
 * - Pagination
 */
export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Invoices</h1>
        <p className="text-muted-foreground mt-1">
          Manage your invoices, track payments, and monitor your business income
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-12 w-full" />}>
        <InvoiceFilters />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <InvoiceList />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-16 w-full" />}>
        <InvoicePagination
          currentPage={1}
          totalPages={1}
          pageSize={20}
          totalItems={0}
        />
      </Suspense>
    </div>
  )
}
