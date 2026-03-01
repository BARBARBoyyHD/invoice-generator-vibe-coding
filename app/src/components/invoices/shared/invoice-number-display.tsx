interface InvoiceNumberDisplayProps {
  invoiceNumber: string
  className?: string
  showPrefix?: boolean
}

/**
 * Invoice Number Display Component
 *
 * Displays invoice number in a consistent format.
 * Can show or hide the INV-YYYY- prefix.
 *
 * @example
 * ```tsx
 * <InvoiceNumberDisplay invoiceNumber="INV-2026-001" />
 * <InvoiceNumberDisplay invoiceNumber="INV-2026-001" showPrefix={false} />
 * ```
 */
export function InvoiceNumberDisplay({ invoiceNumber, className = '', showPrefix = true }: InvoiceNumberDisplayProps) {
  // Extract parts: INV-YYYY-NNN
  const parts = invoiceNumber.split('-')
  const sequentialNumber = parts[parts.length - 1] // Last part (NNN)
  
  if (!showPrefix && parts.length >= 3) {
    // Show only the sequential number
    return (
      <span className={`font-mono font-semibold ${className}`}>
        {sequentialNumber}
      </span>
    )
  }

  return (
    <span className={`font-mono font-semibold ${className}`}>
      {invoiceNumber}
    </span>
  )
}

/**
 * Invoice Number Preview Component
 *
 * Shows the next invoice number that will be assigned.
 * Used in the invoice creation form.
 */
export function InvoiceNumberPreview({ nextNumber, className = '' }: { nextNumber: string; className?: string }) {
  return (
    <div className={`text-sm text-muted-foreground ${className}`}>
      <span className="text-xs mr-2">Next invoice number:</span>
      <InvoiceNumberDisplay invoiceNumber={nextNumber} />
    </div>
  )
}
