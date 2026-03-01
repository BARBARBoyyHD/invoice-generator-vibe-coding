"use client"

import * as React from "react"
import { useForm, Controller, UseFormReturn } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createTransactionSchema, type CreateTransactionInput, type UpdateTransactionInput } from "@/lib/validations/transaction"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PaymentMethodSelect } from "./PaymentMethodSelect"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { toast } from "sonner"

interface TransactionFormProps {
  invoiceId?: string
  transaction?: any | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

/**
 * TransactionForm Component
 * 
 * Form for creating and editing transactions.
 * Integrates React Hook Form with Zod validation.
 * Used in a dialog modal for adding/editing payments.
 * 
 * Features:
 * - Amount input with currency formatting
 * - Payment method dropdown
 * - Payment date picker
 * - Optional reference number and notes
 * - Form validation with inline errors
 * - Success/error toast notifications
 */
export function TransactionForm({
  invoiceId,
  transaction,
  open,
  onOpenChange,
  onSuccess,
}: TransactionFormProps) {
  const isEditing = !!transaction

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateTransactionInput>({
    resolver: zodResolver(createTransactionSchema),
    defaultValues: {
      invoice_id: invoiceId || "",
      amount: 0,
      payment_method: "bank_transfer",
      payment_date: new Date(),
      reference_number: "",
      notes: "",
    },
  })

  // Populate form when editing
  React.useEffect(() => {
    if (transaction && open) {
      setValue("invoice_id", transaction.invoice_id)
      setValue("amount", transaction.amount)
      setValue("payment_method", transaction.payment_method)
      setValue("payment_date", new Date(transaction.payment_date))
      setValue("reference_number", transaction.reference_number || "")
      setValue("notes", transaction.notes || "")
    } else if (!transaction && open) {
      // Reset for new transaction
      reset({
        invoice_id: invoiceId || "",
        amount: 0,
        payment_method: "bank_transfer",
        payment_date: new Date(),
        reference_number: "",
        notes: "",
      })
    }
  }, [transaction, open, invoiceId, setValue, reset])

  const onSubmit = async (data: CreateTransactionInput) => {
    try {
      // Import actions dynamically to avoid SSR issues
      const { createTransactionAction, updateTransactionAction } = await import("@/actions/transactions")

      // Convert payment_date to Date if it's a string
      const submitData = {
        ...data,
        payment_date: data.payment_date instanceof Date ? data.payment_date : new Date(data.payment_date),
      }

      let result
      if (isEditing && transaction?.id) {
        result = await updateTransactionAction(transaction.id, submitData)
      } else {
        result = await createTransactionAction(submitData)
      }

      if (result.success) {
        toast.success(isEditing ? "Transaction updated" : "Payment recorded successfully")
        onOpenChange(false)
        onSuccess?.()
      } else {
        toast.error(result.error?.message || "Failed to save transaction")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      toast.error("An unexpected error occurred")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Transaction" : "Record Payment"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                max="999999.99"
                placeholder="0.00"
                className="pl-8"
                {...register("amount", { valueAsNumber: true })}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-destructive">{errors.amount.message}</p>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label htmlFor="payment_method">Payment Method *</Label>
            <Controller
              name="payment_method"
              control={control}
              render={({ field }) => (
                <PaymentMethodSelect
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select payment method"
                />
              )}
            />
            {errors.payment_method && (
              <p className="text-sm text-destructive">{errors.payment_method.message}</p>
            )}
          </div>

          {/* Payment Date */}
          <div className="space-y-2">
            <Label htmlFor="payment_date">Payment Date *</Label>
            <Input
              id="payment_date"
              type="date"
              {...register("payment_date", {
                setValueAs: (value: string) => new Date(value),
              })}
            />
            {errors.payment_date && (
              <p className="text-sm text-destructive">{errors.payment_date.message}</p>
            )}
          </div>

          {/* Reference Number */}
          <div className="space-y-2">
            <Label htmlFor="reference_number">Reference Number</Label>
            <Input
              id="reference_number"
              type="text"
              placeholder="e.g., TXN123, Check #456"
              {...register("reference_number")}
            />
            <p className="text-xs text-muted-foreground">
              Recommended for bank transfers and checks
            </p>
            {errors.reference_number && (
              <p className="text-sm text-destructive">{errors.reference_number.message}</p>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Additional details about this payment..."
              rows={3}
              {...register("notes")}
            />
            {errors.notes && (
              <p className="text-sm text-destructive">{errors.notes.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : isEditing ? "Update" : "Record Payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
