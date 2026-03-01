/**
 * Generate invoice number in format INV-YYYY-NNN
 * This is a client-side helper for display purposes
 * The actual generation happens server-side in the Server Action
 */

/**
 * Format sequential number with zero-padding
 */
export function formatSequentialNumber(number: number): string {
  return String(number).padStart(3, '0')
}

/**
 * Parse invoice number to extract components
 */
export function parseInvoiceNumber(invoiceNumber: string): { year: number; sequential: number } | null {
  const match = invoiceNumber.match(/^INV-(\d{4})-(\d{3})$/)
  if (!match) {
    return null
  }
  return {
    year: parseInt(match[1], 10),
    sequential: parseInt(match[2], 10),
  }
}

/**
 * Get next sequential number from current invoice number
 */
export function getNextSequentialNumber(currentInvoiceNumber: string): number {
  const parsed = parseInvoiceNumber(currentInvoiceNumber)
  if (!parsed) {
    return 1
  }
  return parsed.sequential + 1
}

/**
 * Generate expected next invoice number (for preview)
 * This is an estimate - actual number is generated server-side
 */
export function generateNextInvoiceNumber(lastInvoiceNumber?: string): string {
  const year = new Date().getFullYear()
  
  if (!lastInvoiceNumber) {
    return `INV-${year}-001`
  }
  
  const parsed = parseInvoiceNumber(lastInvoiceNumber)
  if (!parsed || parsed.year !== year) {
    // New year or invalid format, start from 001
    return `INV-${year}-001`
  }
  
  const nextSequential = parsed.sequential + 1
  return `INV-${year}-${formatSequentialNumber(nextSequential)}`
}

/**
 * Validate invoice number format
 */
export function isValidInvoiceNumber(invoiceNumber: string): boolean {
  return /^INV-\d{4}-\d{3}$/.test(invoiceNumber)
}

/**
 * Get invoice number year
 */
export function getInvoiceNumberYear(invoiceNumber: string): number | null {
  const parsed = parseInvoiceNumber(invoiceNumber)
  return parsed?.year || null
}

/**
 * Compare two invoice numbers (for sorting)
 */
export function compareInvoiceNumbers(a: string, b: string): number {
  const parsedA = parseInvoiceNumber(a)
  const parsedB = parseInvoiceNumber(b)
  
  if (!parsedA || !parsedB) {
    return a.localeCompare(b)
  }
  
  // Compare years first
  if (parsedA.year !== parsedB.year) {
    return parsedA.year - parsedB.year
  }
  
  // Then compare sequential numbers
  return parsedA.sequential - parsedB.sequential
}
