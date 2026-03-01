import { InvoiceItem } from '@/lib/validations/invoice'

/**
 * Calculate invoice subtotal from line items
 */
export function calculateSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
}

/**
 * Calculate tax amount
 */
export function calculateTaxAmount(subtotal: number, taxRate: number): number {
  return subtotal * (taxRate / 100)
}

/**
 * Calculate down payment amount
 * Supports both percentage and fixed amount
 */
export function calculateDpAmount(
  subtotal: number,
  taxAmount: number,
  usePercentage: boolean,
  percentage: number,
  fixedAmount: number
): number {
  if (usePercentage) {
    return (subtotal + taxAmount) * (percentage / 100)
  }
  return fixedAmount
}

/**
 * Calculate invoice total
 */
export function calculateTotal(subtotal: number, taxAmount: number, dpAmount: number): number {
  return subtotal + taxAmount - dpAmount
}

/**
 * Calculate all invoice totals at once
 * Returns rounded values (2 decimal places)
 */
export function calculateInvoiceTotals(
  items: InvoiceItem[],
  taxRate: number,
  useDpPercentage: boolean,
  dpPercentage: number,
  dpFixedAmount: number
) {
  const subtotal = calculateSubtotal(items)
  const taxAmount = calculateTaxAmount(subtotal, taxRate)
  const dpAmount = calculateDpAmount(subtotal, taxAmount, useDpPercentage, dpPercentage, dpFixedAmount)
  const total = calculateTotal(subtotal, taxAmount, dpAmount)

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    taxAmount: Math.round(taxAmount * 100) / 100,
    dpAmount: Math.round(dpAmount * 100) / 100,
    total: Math.round(total * 100) / 100,
  }
}

/**
 * Recalculate totals when items or rates change
 */
export function recalculateTotals(
  items: InvoiceItem[],
  taxRate: number,
  useDpPercentage: boolean,
  dpPercentage: number,
  dpFixedAmount: number
) {
  return calculateInvoiceTotals(items, taxRate, useDpPercentage, dpPercentage, dpFixedAmount)
}
