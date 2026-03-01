'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useInvoiceStore } from '@/stores/invoice-store'
import { useInvoice } from '@/hooks/use-invoice'
import { InvoiceTable } from './invoice-table'
import { InvoiceCard } from './invoice-card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, FileText } from 'lucide-react'

/**
 * Invoice List Component
 *
 * Main container for displaying invoice list.
 * Responsive: shows table on desktop, cards on mobile.
 *
 * Features:
 * - Loading skeletons
 * - Empty state with CTA
 * - Responsive layout
 * - Action handlers
 */
export function InvoiceList() {
  const router = useRouter()
  const { invoices, isLoading, fetchInvoices, deleteInvoice } = useInvoice()

  useEffect(() => {
    fetchInvoices()
  }, [fetchInvoices])

  // Memoize navigation handlers to prevent unnecessary re-renders of child components
  const handleView = useCallback((id: string) => {
    router.push(`/invoices/${id}`)
  }, [router])

  const handleEdit = useCallback((id: string) => {
    router.push(`/invoices/${id}/edit`)
  }, [router])

  const handleCreate = useCallback(() => {
    router.push('/invoices/new')
  }, [router])

  const handleDelete = useCallback(async (id: string) => {
    const success = await deleteInvoice(id)
    if (success) {
      // Toast is shown by the hook
    }
  }, [deleteInvoice])

  // Loading state
  if (isLoading && invoices.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  // Empty state
  if (!isLoading && invoices.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FileText className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No invoices yet</h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          Create your first invoice to start tracking your business income and payments.
        </p>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Create Your First Invoice
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Invoices</h2>
          <p className="text-sm text-muted-foreground">
            {invoices.length} invoice{invoices.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          New Invoice
        </Button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block">
        <InvoiceTable
          invoices={invoices}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden grid gap-4">
        {invoices.map((invoice) => (
          <InvoiceCard
            key={invoice.id}
            invoice={invoice}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}
