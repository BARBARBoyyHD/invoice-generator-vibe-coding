'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/custom-dropdown-menu'
import { MoreVertical, Eye, Pencil, Trash2, Download, Send, CheckCircle, MessageSquare } from 'lucide-react'
import { DownloadInvoiceButton } from './download-invoice-button'

interface InvoiceActionsMenuProps {
  invoiceId: string
  status: string
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onSend?: (id: string) => void
  onMarkAsPaid?: (id: string) => void
  onSendReminder?: (id: string) => void
}

/**
 * Invoice Actions Menu Component
 *
 * Provides context-aware actions based on invoice status.
 * Uses a custom dropdown menu (no Radix Slot) to avoid ref composition issues.
 *
 * Status-based actions:
 * - Draft: View, Edit, Delete, Send
 * - Pending: View, Mark as Paid, Download, Send Reminder
 * - Paid: View, Download
 * - Overdue: View, Mark as Paid, Send Reminder
 *
 * @example
 * ```tsx
 * <InvoiceActionsMenu
 *   invoiceId={invoice.id}
 *   status={invoice.status}
 *   onView={(id) => router.push(`/invoices/${id}`)}
 *   onEdit={(id) => router.push(`/invoices/${id}/edit`)}
 * />
 * ```
 */
export function InvoiceActionsMenu({
  invoiceId,
  status,
  onView,
  onEdit,
  onDelete,
  onSend,
  onMarkAsPaid,
  onSendReminder,
}: InvoiceActionsMenuProps) {
  const [open, setOpen] = useState(false)
  const statusLower = status.toLowerCase()

  const handleTriggerClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setOpen(!open)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleTriggerClick}
          aria-expanded={open}
          aria-haspopup="menu"
        >
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">Actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {/* View - always available */}
        <DropdownMenuItem onClick={() => onView?.(invoiceId)}>
          <Eye className="mr-2 h-4 w-4" />
          View
        </DropdownMenuItem>

        {/* Edit - available for draft, pending, overdue */}
        {statusLower !== 'paid' && (
          <DropdownMenuItem onClick={() => onEdit?.(invoiceId)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
        )}

        {/* Download - always available */}
        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
          <DownloadInvoiceButton
            invoiceId={invoiceId}
            variant="ghost"
            size="default"
            showLabel={true}
          />
        </DropdownMenuItem>

        {/* Draft-specific actions */}
        {statusLower === 'draft' && (
          <>
            <DropdownMenuItem onClick={() => onSend?.(invoiceId)}>
              <Send className="mr-2 h-4 w-4" />
              Send to Client
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete?.(invoiceId)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </>
        )}

        {/* Pending actions */}
        {statusLower === 'pending' && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onMarkAsPaid?.(invoiceId)}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark as Paid
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSendReminder?.(invoiceId)}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Reminder
            </DropdownMenuItem>
          </>
        )}

        {/* Paid actions */}
        {statusLower === 'paid' && (
          <DropdownMenuSeparator />
        )}

        {/* Overdue actions */}
        {statusLower === 'overdue' && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onMarkAsPaid?.(invoiceId)}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark as Paid
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSendReminder?.(invoiceId)}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Reminder
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
