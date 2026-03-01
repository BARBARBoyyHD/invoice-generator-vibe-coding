'use client'

import { InvoiceItemsArray } from './invoice-items-array'
import { InvoiceCalculationsDisplay } from '@/components/invoices/shared/invoice-calculations'
import { useInvoiceFormStore } from '@/stores/invoice-form-store'
import { calculateInvoiceTotals } from '@/lib/utils/invoice-calculator'
import { useFormContext } from 'react-hook-form'
import { InvoiceFormData } from '@/lib/validations/invoice'

/**
 * Line Items Step Component
 *
 * Step 2 of the invoice creation wizard.
 * Handles: line items, taxes, down payment
 */
export function LineItemsStep() {
  const { watch } = useFormContext<InvoiceFormData>()
  const formData = watch()

  // Calculate totals in real-time
  const calculations = calculateInvoiceTotals(
    formData.items,
    formData.taxRate,
    formData.useDpPercentage,
    formData.dpPercentage,
    formData.dpFixedAmount
  )

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Line Items</h2>

      {/* Items */}
      <div>
        <InvoiceItemsArray />
      </div>

      {/* Tax and DP Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tax */}
        <div className="space-y-4">
          <h3 className="font-semibold">Tax Settings</h3>
          {/* Tax rate input would go here - simplified for now */}
          <div className="text-sm text-muted-foreground">
            Tax rate: {formData.taxRate}%
          </div>
        </div>

        {/* Down Payment */}
        <div className="space-y-4">
          <h3 className="font-semibold">Down Payment</h3>
          <div className="text-sm text-muted-foreground">
            {formData.useDpPercentage 
              ? `DP: ${formData.dpPercentage}%`
              : `DP: $${formData.dpFixedAmount}`
            }
          </div>
        </div>
      </div>

      {/* Calculations Summary */}
      <InvoiceCalculationsDisplay calculations={calculations} compact />
    </div>
  )
}
