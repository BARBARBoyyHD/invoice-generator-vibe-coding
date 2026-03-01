'use client'

import { useFormContext } from 'react-hook-form'
import { InvoiceFormData } from '@/lib/validations/invoice'
import { InvoiceCalculationsDisplay } from '@/components/invoices/shared/invoice-calculations'
import { calculateInvoiceTotals } from '@/lib/utils/invoice-calculator'
import { formatCurrency } from '@/lib/utils/format'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

/**
 * Review Step Component
 *
 * Step 3 of the invoice creation wizard.
 * Displays complete invoice summary for final review before saving.
 */
export function ReviewStep() {
  const { watch, control } = useFormContext<InvoiceFormData>()
  const formData = watch()

  // Calculate totals
  const calculations = calculateInvoiceTotals(
    formData.items,
    formData.taxRate,
    formData.useDpPercentage,
    formData.dpPercentage,
    formData.dpFixedAmount
  )

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Review Invoice</h2>

      {/* Invoice Info */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Invoice Date</p>
              <p className="font-medium">{formData.invoiceDate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-medium">{formData.dueDate}</p>
            </div>
          </div>
          
          <Separator />

          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="font-medium capitalize">{formData.status}</p>
          </div>
        </CardContent>
      </Card>

      {/* Client Info */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-3">Client Information</h3>
          <div className="space-y-1">
            <p className="font-medium">{formData.client.name}</p>
            {formData.client.email && (
              <p className="text-sm text-muted-foreground">{formData.client.email}</p>
            )}
            {formData.client.address && (
              <p className="text-sm text-muted-foreground">{formData.client.address}</p>
            )}
            {formData.client.phone && (
              <p className="text-sm text-muted-foreground">{formData.client.phone}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Line Items */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-3">Line Items</h3>
          <div className="space-y-3">
            {formData.items.map((item, index) => (
              <div key={index} className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="font-medium">{item.description || 'Item'}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity} × {formatCurrency(item.rate)}
                  </p>
                </div>
                <p className="font-medium">
                  {formatCurrency(item.quantity * item.rate)}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {formData.notes && (
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Notes</h3>
            <p className="text-sm text-muted-foreground">{formData.notes}</p>
          </CardContent>
        </Card>
      )}

      {/* Calculations */}
      <InvoiceCalculationsDisplay calculations={calculations} />
    </div>
  )
}
