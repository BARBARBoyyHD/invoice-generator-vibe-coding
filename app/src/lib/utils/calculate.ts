/**
 * Invoice calculation utilities
 */

interface InvoiceItem {
  id?: string
  description: string
  quantity: number
  price: number
}

interface InvoiceCalculations {
  subtotal: number
  taxAmount: number
  total: number
  discountAmount: number
  balanceDue: number
}

/**
 * Calculate subtotal from line items
 * @param items - Array of invoice items
 */
export function calculateSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => {
    return sum + (item.quantity * item.price)
  }, 0)
}

/**
 * Calculate tax amount
 * @param subtotal - Subtotal amount
 * @param taxRate - Tax rate percentage
 */
export function calculateTax(subtotal: number, taxRate: number): number {
  return subtotal * (taxRate / 100)
}

/**
 * Calculate discount amount
 * @param amount - Amount to discount
 * @param discountType - Type of discount: 'percentage' or 'fixed'
 * @param discountValue - Discount value (percentage or fixed amount)
 */
export function calculateDiscount(
  amount: number,
  discountType: 'percentage' | 'fixed',
  discountValue: number
): number {
  if (discountType === 'percentage') {
    return amount * (discountValue / 100)
  }
  return discountValue
}

/**
 * Calculate down payment amount
 * @param total - Total invoice amount
 * @param dpPercentage - Down payment percentage
 */
export function calculateDownPayment(total: number, dpPercentage: number): number {
  return total * (dpPercentage / 100)
}

/**
 * Calculate balance due
 * @param total - Total amount
 * @param amountPaid - Amount already paid
 */
export function calculateBalanceDue(total: number, amountPaid: number): number {
  return total - amountPaid
}

/**
 * Complete invoice calculation
 * @param items - Line items
 * @param taxRate - Tax rate percentage
 * @param discountType - Discount type
 * @param discountValue - Discount value
 * @param amountPaid - Amount already paid (for DP/partial payments)
 */
export function calculateInvoice(
  items: InvoiceItem[],
  taxRate: number = 0,
  discountType: 'percentage' | 'fixed' = 'fixed',
  discountValue: number = 0,
  amountPaid: number = 0
): InvoiceCalculations {
  const subtotal = calculateSubtotal(items)
  const taxAmount = calculateTax(subtotal, taxRate)
  const discountAmount = calculateDiscount(subtotal + taxAmount, discountType, discountValue)
  const total = subtotal + taxAmount - discountAmount
  const balanceDue = calculateBalanceDue(total, amountPaid)

  return {
    subtotal,
    taxAmount,
    total,
    discountAmount,
    balanceDue,
  }
}

/**
 * Determine invoice status based on payment
 * @param balanceDue - Remaining balance
 * @param dueDate - Due date
 */
export function determineInvoiceStatus(
  balanceDue: number,
  dueDate?: string
): 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled' {
  if (balanceDue <= 0) {
    return 'paid'
  }
  
  if (dueDate) {
    const due = new Date(dueDate)
    const today = new Date()
    if (due < today) {
      return 'overdue'
    }
  }
  
  return 'pending'
}

/**
 * Generate next invoice number
 * @param lastInvoiceNumber - Last used invoice number
 * @param year - Year for the invoice number
 * 
 * @example
 * generateInvoiceNumber("INV-2026-001", 2026) // "INV-2026-002"
 * generateInvoiceNumber(undefined, 2026) // "INV-2026-001"
 */
export function generateInvoiceNumber(
  lastInvoiceNumber?: string,
  year: number = new Date().getFullYear()
): string {
  if (!lastInvoiceNumber) {
    return `INV-${year}-001`
  }

  // Extract the number part from the last invoice
  const match = lastInvoiceNumber.match(/-(\d+)$/)
  if (!match) {
    return `INV-${year}-001`
  }

  const lastNumber = parseInt(match[1], 10)
  const nextNumber = lastNumber + 1
  
  // Pad with zeros to 3 digits
  const paddedNumber = nextNumber.toString().padStart(3, '0')
  
  return `INV-${year}-${paddedNumber}`
}

/**
 * Validate invoice data
 * @param invoice - Invoice data to validate
 */
export function validateInvoiceData(invoice: {
  client_name: string
  items: InvoiceItem[]
  total: number
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!invoice.client_name || invoice.client_name.trim() === '') {
    errors.push('Client name is required')
  }

  if (!invoice.items || invoice.items.length === 0) {
    errors.push('At least one line item is required')
  }

  if (invoice.total <= 0) {
    errors.push('Total amount must be greater than zero')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
