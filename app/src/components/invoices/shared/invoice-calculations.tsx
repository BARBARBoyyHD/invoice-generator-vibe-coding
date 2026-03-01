'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

interface InvoiceCalculations {
  subtotal: number
  taxRate?: number
  taxAmount: number
  dpAmount: number
  total: number
  payments?: number
}

interface InvoiceCalculationsDisplayProps {
  calculations: InvoiceCalculations
  className?: string
  compact?: boolean
}

/**
 * Format currency amount
 */
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Invoice Calculations Display Component
 *
 * Shows breakdown of invoice calculations:
 * - Subtotal
 * - Tax (with rate)
 * - Down Payment (DP)
 * - Total
 * - Balance Due (if payments recorded)
 *
 * @example
 * ```tsx
 * <InvoiceCalculationsDisplay
 *   calculations={{
 *     subtotal: 1000,
 *     taxRate: 10,
 *     taxAmount: 100,
 *     dpAmount: 200,
 *     total: 900,
 *   }}
 * />
 * ```
 */
export function InvoiceCalculationsDisplay({
  calculations,
  className = '',
  compact = false,
}: InvoiceCalculationsDisplayProps) {
  const { subtotal, taxRate, taxAmount, dpAmount, total, payments } = calculations
  const balanceDue = total - (payments || 0)

  if (compact) {
    return (
      <div className={`space-y-1 ${className}`}>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
        {taxRate !== undefined && taxRate > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax ({taxRate}%):</span>
            <span className="font-medium">{formatCurrency(taxAmount)}</span>
          </div>
        )}
        {dpAmount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">DP:</span>
            <span className="font-medium text-green-500">-{formatCurrency(dpAmount)}</span>
          </div>
        )}
        <Separator />
        <div className="flex justify-between font-semibold">
          <span>Total:</span>
          <span>{formatCurrency(total)}</span>
        </div>
        {payments !== undefined && payments > 0 && (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Payments:</span>
              <span className="font-medium text-green-500">-{formatCurrency(payments)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Balance Due:</span>
              <span className={balanceDue > 0 ? 'text-yellow-500' : 'text-green-500'}>
                {formatCurrency(balanceDue)}
              </span>
            </div>
          </>
        )}
      </div>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
        
        {taxRate !== undefined && taxRate > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax ({taxRate}%)</span>
            <span className="font-medium">{formatCurrency(taxAmount)}</span>
          </div>
        )}
        
        {dpAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Down Payment</span>
            <span className="font-medium text-green-500">-{formatCurrency(dpAmount)}</span>
          </div>
        )}
        
        <Separator />
        
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
        
        {payments !== undefined && payments > 0 && (
          <>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payments Received</span>
              <span className="font-medium text-green-500">{formatCurrency(payments)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-xl">
              <span>Balance Due</span>
              <span className={balanceDue > 0 ? 'text-yellow-500' : 'text-green-500'}>
                {formatCurrency(balanceDue)}
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Calculations Summary Row Component
 *
 * Inline display of calculations for forms and previews.
 */
export function CalculationsSummary({ calculations, className = '' }: { calculations: InvoiceCalculations; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>{formatCurrency(calculations.subtotal)}</span>
      </div>
      {calculations.taxRate !== undefined && calculations.taxRate > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax ({calculations.taxRate}%)</span>
          <span>{formatCurrency(calculations.taxAmount)}</span>
        </div>
      )}
      {calculations.dpAmount > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Down Payment</span>
          <span className="text-green-500">-{formatCurrency(calculations.dpAmount)}</span>
        </div>
      )}
      <Separator />
      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <span>{formatCurrency(calculations.total)}</span>
      </div>
    </div>
  )
}
