'use client'

import { Invoice } from '@/stores/invoice-store'
import { InvoiceStatusBadge } from '@/components/invoices/shared/invoice-status-badge'
import { InvoiceNumberDisplay } from '@/components/invoices/shared/invoice-number-display'
import { InvoiceActionsMenu } from '@/components/invoices/shared/invoice-actions-menu'
import { formatCurrency, formatDate } from '@/lib/utils/format'
import { Button } from '@/components/ui/button'
import { Eye, Pencil, Trash2 } from 'lucide-react'

interface InvoiceCardProps {
  invoice: Invoice
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

/**
 * Invoice Card Component (Mobile)
 * 
 * Displays invoice information in a card layout optimized for mobile screens.
 */
export function InvoiceCard({ invoice, onView, onEdit, onDelete }: InvoiceCardProps) {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete invoice ${invoice.invoiceNumber}?`)) {
      onDelete?.(invoice.id)
    }
  }

  return (
    <div className="border rounded-lg p-4 space-y-3 bg-card">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <InvoiceNumberDisplay 
            invoiceNumber={invoice.invoiceNumber} 
            className="text-lg font-semibold"
          />
          <p className="text-sm text-muted-foreground mt-1">
            {formatDate(invoice.invoiceDate)}
          </p>
        </div>
        <InvoiceStatusBadge status={invoice.status} />
      </div>

      {/* Client Info */}
      <div>
        <p className="text-sm text-muted-foreground">Client</p>
        <p className="font-medium">{invoice.clientName}</p>
      </div>

      {/* Amount and Due Date */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Amount</p>
          <p className="font-semibold">{formatCurrency(invoice.total)}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Due Date</p>
          <p className={`font-medium ${
            invoice.status === 'overdue' ? 'text-red-500' : ''
          }`}>
            {formatDate(invoice.dueDate)}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onView?.(invoice.id)}
        >
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
        {invoice.status === 'draft' && (
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onEdit?.(invoice.id)}
          >
            <Pencil className="h-4 w-4 mr-1" />
            Edit
          </Button>
        )}
        {invoice.status === 'draft' && (
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-destructive"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete
          </Button>
        )}
      </div>
    </div>
  )
}
