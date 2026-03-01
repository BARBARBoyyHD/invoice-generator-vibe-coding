import { z } from 'zod'

/**
 * Invoice Status Enum
 * Represents the lifecycle state of an invoice
 */
export const invoiceStatusSchema = z.enum(['draft', 'pending', 'paid', 'overdue'])

export type InvoiceStatus = z.infer<typeof invoiceStatusSchema>

/**
 * Payment Type Enum
 * Represents the payment expectation for an invoice
 * Must match database CHECK constraint: 'full', 'dp', 'milestone'
 */
export const paymentTypeSchema = z.enum(['full', 'dp', 'milestone'])

export type PaymentType = z.infer<typeof paymentTypeSchema>

/**
 * Invoice Item Schema
 * Represents a single line item in an invoice
 */
export const invoiceItemSchema = z.object({
  id: z.string().uuid().optional(),
  description: z.string().min(1, 'Description is required'),
  quantity: z.number().positive('Quantity must be greater than 0'),
  rate: z.number().positive('Rate must be greater than 0'),
})

export type InvoiceItem = z.infer<typeof invoiceItemSchema>

/**
 * Client Information Schema
 * Client data embedded in invoice
 */
export const invoiceClientSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Client name is required'),
  email: z.string().email('Invalid email format').optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
})

export type InvoiceClient = z.infer<typeof invoiceClientSchema>

/**
 * Invoice Form Data Schema
 * Complete invoice data for creation/editing
 */
export const invoiceFormDataSchema = z.object({
  // Invoice identification
  invoiceNumber: z.string().optional(), // Auto-generated on create
  
  // Dates
  invoiceDate: z.string().min(1, 'Invoice date is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  
  // Client information
  client: invoiceClientSchema.refine(
    (data) => data.id || data.name,
    { message: 'Client ID or name is required' }
  ),
  
  // Line items (minimum 1 required)
  items: z.array(invoiceItemSchema).min(1, 'At least one line item is required'),
  
  // Financial fields
  taxRate: z.number().min(0).max(100).default(0),
  taxAmount: z.number().default(0), // Calculated
  
  // Down payment (DP) - either percentage or fixed amount
  useDpPercentage: z.boolean().default(false),
  dpPercentage: z.number().min(0).max(100).default(0),
  dpFixedAmount: z.number().min(0).default(0),
  dpAmount: z.number().default(0), // Calculated
  
  // Calculated totals
  subtotal: z.number().default(0), // Calculated
  total: z.number().default(0), // Calculated

  // Notes
  notes: z.string().optional(),

  // Payment type
  paymentType: paymentTypeSchema.default('full'),

  // Status
  status: invoiceStatusSchema.default('draft'),
})

export type InvoiceFormData = z.infer<typeof invoiceFormDataSchema>

/**
 * Invoice Filters Schema
 * For filtering invoice list
 */
export const invoiceFiltersSchema = z.object({
  status: z.array(invoiceStatusSchema).optional(),
  clientId: z.string().uuid().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().positive().default(20),
  sortBy: z.enum(['created_at', 'invoice_number', 'total', 'due_date', 'client_name']).default('created_at'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export type InvoiceFilters = z.infer<typeof invoiceFiltersSchema>

/**
 * Invoice List Response Schema
 * Paginated response for invoice list
 */
export const invoiceListResponseSchema = z.object({
  invoices: z.array(invoiceFormDataSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number(),
})

export type InvoiceListResponse = z.infer<typeof invoiceListResponseSchema>

/**
 * Validation helper for invoice form
 * Validates that due date is after invoice date
 */
export function validateInvoiceDates(data: InvoiceFormData): boolean {
  const invoiceDate = new Date(data.invoiceDate)
  const dueDate = new Date(data.dueDate)
  return dueDate >= invoiceDate
}

/**
 * Calculation helper for invoice totals
 */
export function calculateInvoiceTotals(
  items: InvoiceItem[],
  taxRate: number,
  useDpPercentage: boolean,
  dpPercentage: number,
  dpFixedAmount: number
) {
  // Calculate subtotal
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  
  // Calculate tax
  const taxAmount = subtotal * (taxRate / 100)
  
  // Calculate DP
  const dpAmount = useDpPercentage
    ? (subtotal + taxAmount) * (dpPercentage / 100)
    : dpFixedAmount
  
  // Calculate total
  const total = subtotal + taxAmount - dpAmount
  
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    taxAmount: Math.round(taxAmount * 100) / 100,
    dpAmount: Math.round(dpAmount * 100) / 100,
    total: Math.round(total * 100) / 100,
  }
}
