"use client"

import * as React from "react"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Pencil, Trash2 } from "lucide-react"
import { TransactionForm } from "./TransactionForm"
import { getPaymentMethodLabel } from "@/lib/validations/transaction"
import { toast } from "sonner"
import { useTransactionStore } from "@/stores/transaction-store"

interface TransactionDetailProps {
  transaction: any | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

/**
 * TransactionDetail Component
 * 
 * Displays full transaction metadata in a dialog.
 * Features:
 * - Full transaction details display
 * - Edit button to open TransactionForm in edit mode
 * - Delete button with confirmation dialog
 * - Formatted amounts with currency symbol
 * - Formatted dates in user's locale
 */
export function TransactionDetail({
  transaction,
  open,
  onOpenChange,
  onSuccess,
}: TransactionDetailProps) {
  const [isEditOpen, setIsEditOpen] = React.useState(false)
  const { deleteTransaction, fetchByInvoiceId, fetchSummary } = useTransactionStore()

  if (!transaction) return null

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction? This action cannot be undone."
    )
    if (!confirmed) return

    try {
      await deleteTransaction(transaction.id)
      toast.success("Transaction deleted")
      onOpenChange(false)
      onSuccess?.()
    } catch (error) {
      toast.error("Failed to delete transaction")
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Amount */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="text-2xl font-bold">${transaction.amount.toFixed(2)}</span>
            </div>

            <Separator />

            {/* Payment Method */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Payment Method</span>
              <Badge variant="outline">
                {getPaymentMethodLabel(transaction.payment_method)}
              </Badge>
            </div>

            {/* Payment Date */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Payment Date</span>
              <span>
                {format(new Date(transaction.payment_date), "EEEE, MMMM dd, yyyy")}
              </span>
            </div>

            {/* Reference Number */}
            {transaction.reference_number && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Reference Number</span>
                  <span className="font-mono">{transaction.reference_number}</span>
                </div>
                <Separator />
              </>
            )}

            {/* Notes */}
            {transaction.notes && (
              <>
                <div className="space-y-1">
                  <span className="text-sm text-muted-foreground">Notes</span>
                  <p className="text-sm bg-muted p-3 rounded-md">{transaction.notes}</p>
                </div>
                <Separator />
              </>
            )}

            {/* Metadata */}
            <div className="text-xs text-muted-foreground space-y-1">
              <div className="flex justify-between">
                <span>Created:</span>
                <span>
                  {format(new Date(transaction.created_at), "MMM dd, yyyy 'at' HH:mm")}
                </span>
              </div>
              {transaction.updated_at && (
                <div className="flex justify-between">
                  <span>Updated:</span>
                  <span>
                    {format(new Date(transaction.updated_at), "MMM dd, yyyy 'at' HH:mm")}
                  </span>
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsEditOpen(true)
                onOpenChange(false)
              }}
            >
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Form Dialog */}
      <TransactionForm
        invoiceId={transaction.invoice_id}
        transaction={transaction}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        onSuccess={() => {
          setIsEditOpen(false)
          onOpenChange(false)
          onSuccess?.()
        }}
      />
    </>
  )
}
