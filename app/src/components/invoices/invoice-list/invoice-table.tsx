'use client'

import { Invoice } from '@/stores/invoice-store'
import { InvoiceStatusBadge } from '@/components/invoices/shared/invoice-status-badge'
import { InvoiceNumberDisplay } from '@/components/invoices/shared/invoice-number-display'
import { InvoiceActionsMenu } from '@/components/invoices/shared/invoice-actions-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCurrency, formatDate } from '@/lib/utils/format'

interface InvoiceTableProps {
  invoices: Invoice[]
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onDownload?: (id: string) => void
  onMarkAsPaid?: (id: string) => void
  onSendReminder?: (id: string) => void
}

/**
 * Invoice Table Component (Desktop)
 * 
 * Displays invoices in a table layout optimized for desktop screens.
 */
export function InvoiceTable({
  invoices,
  onView,
  onEdit,
  onDelete,
  onDownload,
  onMarkAsPaid,
  onSendReminder,
}: InvoiceTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Invoice #</TableHead>
          <TableHead>Client</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-right">Due Date</TableHead>
          <TableHead className="w-[50px]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>
              <InvoiceNumberDisplay invoiceNumber={invoice.invoiceNumber} />
            </TableCell>
            <TableCell>
              <div>
                <p className="font-medium">{invoice.clientName}</p>
                {invoice.clientEmail && (
                  <p className="text-sm text-muted-foreground">{invoice.clientEmail}</p>
                )}
              </div>
            </TableCell>
            <TableCell className="text-right">
              <p className="font-semibold">{formatCurrency(invoice.total)}</p>
            </TableCell>
            <TableCell className="text-center">
              <InvoiceStatusBadge status={invoice.status} />
            </TableCell>
            <TableCell className="text-right">
              <div className="flex flex-col items-end">
                <p className={`font-medium ${
                  invoice.status === 'overdue' ? 'text-red-500' : ''
                }`}>
                  {formatDate(invoice.dueDate)}
                </p>
                {invoice.status === 'overdue' && (
                  <p className="text-xs text-red-500">Overdue</p>
                )}
              </div>
            </TableCell>
            <TableCell>
              <InvoiceActionsMenu
                invoiceId={invoice.id}
                status={invoice.status}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
                onMarkAsPaid={onMarkAsPaid}
                onSendReminder={onSendReminder}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
