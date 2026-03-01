import { z } from 'zod'

/**
 * Payment Methods Enum
 * Represents all supported payment methods for transactions
 */
export const PAYMENT_METHODS = {
  bank_transfer: 'Bank Transfer',
  paypal: 'PayPal',
  wise: 'Wise',
  cash: 'Cash',
  check: 'Check',
  credit_card: 'Credit Card',
  other: 'Other',
} as const

export const paymentMethodSchema = z.enum(Object.keys(PAYMENT_METHODS) as [string, ...string[]])

export type PaymentMethod = z.infer<typeof paymentMethodSchema>

/**
 * Transaction Schema
 * Represents a payment transaction linked to an invoice
 */
export const transactionSchema = z.object({
  id: z.string().uuid().optional(),
  invoice_id: z.string().uuid('Invalid invoice ID'),
  user_id: z.string().uuid('Invalid user ID'),
  amount: z.number()
    .positive('Amount must be greater than 0')
    .max(999999.99, 'Amount cannot exceed 999,999.99'),
  payment_method: z.string(),
  payment_date: z.string().or(z.date()),
  reference_number: z.string().optional(),
  notes: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
})

export type Transaction = z.infer<typeof transactionSchema>

/**
 * Create Transaction Input Schema
 * Used when creating a new transaction
 * Note: user_id is added by the server action
 */
export const createTransactionSchema = transactionSchema
  .omit({
    id: true,
    created_at: true,
    updated_at: true,
    user_id: true, // User ID is added server-side
  })

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>

/**
 * Update Transaction Input Schema
 * Used when updating an existing transaction
 * All fields are optional
 */
export const updateTransactionSchema = z.object({
  amount: z.number()
    .positive('Amount must be greater than 0')
    .max(999999.99, 'Amount cannot exceed 999,999.99')
    .optional(),
  payment_method: paymentMethodSchema.optional(),
  payment_date: z.date().optional(),
  reference_number: z.string().optional(),
  notes: z.string().optional(),
})

export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>

/**
 * Transaction Filters Schema
 * For filtering transaction lists
 */
export const transactionFiltersSchema = z.object({
  invoice_id: z.string().uuid().optional(),
  payment_methods: z.array(paymentMethodSchema).optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  amountMin: z.number().positive().optional(),
  amountMax: z.number().positive().optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().positive().default(20),
  sortBy: z.enum(['payment_date', 'amount', 'created_at']).default('payment_date'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export type TransactionFilters = z.infer<typeof transactionFiltersSchema>

/**
 * Transaction List Response Schema
 * Paginated response for transaction lists
 */
export const transactionListResponseSchema = z.object({
  transactions: z.array(transactionSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number(),
  summary: z.object({
    totalPaid: z.number(),
    transactionCount: z.number(),
  }),
})

export type TransactionListResponse = z.infer<typeof transactionListResponseSchema>

/**
 * Transaction Summary Schema
 * Aggregated transaction data for an invoice
 */
export const transactionSummarySchema = z.object({
  invoice_id: z.string().uuid(),
  totalPaid: z.number(),
  transactionCount: z.number(),
  lastPaymentDate: z.string().optional(),
  paymentMethods: z.record(z.string(), z.number()), // method -> count
})

export type TransactionSummary = z.infer<typeof transactionSummarySchema>

/**
 * Validation helper for transaction amounts
 * Ensures amount is properly rounded to 2 decimal places
 */
export function validateAmount(amount: number): number {
  return Math.round(amount * 100) / 100
}

/**
 * Validation helper for transaction dates
 * Ensures payment date is valid
 */
export function validatePaymentDate(date: string | Date): Date {
  const parsed = typeof date === 'string' ? new Date(date) : date
  if (isNaN(parsed.getTime())) {
    throw new Error('Invalid payment date')
  }
  return parsed
}

/**
 * Get payment method label
 * Returns human-readable label for payment method
 */
export function getPaymentMethodLabel(method: PaymentMethod): string {
  return PAYMENT_METHODS[method as keyof typeof PAYMENT_METHODS] || method
}

/**
 * Get all payment methods as options
 * Returns array of { value, label } for dropdown usage
 */
export function getPaymentMethodOptions() {
  return Object.entries(PAYMENT_METHODS).map(([value, label]) => ({
    value,
    label,
  }))
}
