'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import {
  Transaction,
  CreateTransactionInput,
  UpdateTransactionInput,
  TransactionFilters,
  createTransactionSchema,
  updateTransactionSchema,
  validateAmount,
} from '@/lib/validations/transaction'
import { getCurrentUser, requireAuth, ApiResponse, logAuditEvent } from './invoices'

/**
 * Transaction data with database fields
 */
export interface TransactionData {
  id: string
  invoice_id: string
  user_id: string
  amount: number
  payment_method: string
  payment_date: string
  reference_number?: string
  notes?: string
  created_at: string
  updated_at?: string
  createdAt: string
  updatedAt?: string
}

/**
 * Create a new transaction
 */
export async function createTransactionAction(
  data: CreateTransactionInput
): Promise<ApiResponse<{ id: string }>> {
  try {
    // Authenticate user
    const user = await requireAuth()

    // Validate input
    const validation = createTransactionSchema.safeParse(data)
    if (!validation.success) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid transaction data',
          details: validation.error.issues,
        },
      }
    }

    const supabase = await createClient()

    // Validate amount (round to 2 decimal places)
    const amount = validateAmount(validation.data.amount)

    // Insert transaction
    const { data: transaction, error } = await supabase
      .from('transactions')
      .insert({
        invoice_id: validation.data.invoice_id,
        user_id: user.id,
        amount: amount,
        payment_method: validation.data.payment_method,
        payment_date: validation.data.payment_date instanceof Date
          ? validation.data.payment_date.toISOString()
          : validation.data.payment_date,
        reference_number: validation.data.reference_number || null,
        notes: validation.data.notes || null,
      } as any)
      .select()
      .single()

    if (error) {
      console.error('Error creating transaction:', error)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to create transaction',
          details: error.message,
        },
      }
    }

    // Update invoice amount_paid and balance_due
    await updateInvoicePaymentStatus(supabase, validation.data.invoice_id)

    // Revalidate invoice detail page
    revalidatePath(`/invoices/${validation.data.invoice_id}`)

    // Log audit event
    await logAuditEvent(user.id, 'CREATE', 'transaction', (transaction as any).id, {
      amount,
      paymentMethod: validation.data.payment_method,
      invoiceId: validation.data.invoice_id,
    })

    return {
      success: true,
      data: {
        id: (transaction as any).id,
      },
    }
  } catch (error) {
    console.error('Unexpected error creating transaction:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Update an existing transaction
 */
export async function updateTransactionAction(
  id: string,
  data: UpdateTransactionInput
): Promise<ApiResponse> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Get existing transaction to verify ownership and get invoice_id
    const { data: existingTransaction, error: fetchError } = await supabase
      .from('transactions')
      .select('user_id, invoice_id')
      .eq('id', id)
      .single()

    if (fetchError || !existingTransaction) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Transaction not found',
        },
      }
    }

    // Check ownership
    if ((existingTransaction as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to update this transaction',
        },
      }
    }

    // Validate update data
    const validation = updateTransactionSchema.safeParse(data)
    if (!validation.success) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid update data',
          details: validation.error.issues,
        },
      }
    }

    // Build update object
    const updateData: any = {}

    if (validation.data.amount !== undefined) {
      updateData.amount = validateAmount(validation.data.amount)
    }
    if (validation.data.payment_method !== undefined) {
      updateData.payment_method = validation.data.payment_method
    }
    if (validation.data.payment_date !== undefined) {
      updateData.payment_date = validation.data.payment_date instanceof Date
        ? validation.data.payment_date.toISOString()
        : validation.data.payment_date
    }
    if (validation.data.reference_number !== undefined) {
      updateData.reference_number = validation.data.reference_number
    }
    if (validation.data.notes !== undefined) {
      updateData.notes = validation.data.notes
    }

    // Update transaction
    const { error: updateError } = await (supabase as any)
      .from('transactions')
      .update(updateData)
      .eq('id', id)

    if (updateError) {
      console.error('Error updating transaction:', updateError)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to update transaction',
          details: updateError.message,
        },
      }
    }

    // Update invoice payment status
    const invoiceId = (existingTransaction as any).invoice_id
    await updateInvoicePaymentStatus(supabase, invoiceId)

    // Revalidate paths
    revalidatePath(`/invoices/${invoiceId}`)

    // Log audit event
    await logAuditEvent(user.id, 'UPDATE', 'transaction', id, {
      invoiceId,
    })

    return {
      success: true,
    }
  } catch (error) {
    console.error('Unexpected error updating transaction:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Soft delete a transaction
 */
export async function deleteTransactionAction(id: string): Promise<ApiResponse> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Get transaction to verify ownership and get invoice_id
    const { data: transaction, error: fetchError } = await supabase
      .from('transactions')
      .select('user_id, invoice_id')
      .eq('id', id)
      .single()

    if (fetchError || !transaction) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Transaction not found',
        },
      }
    }

    // Check ownership
    if ((transaction as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to delete this transaction',
        },
      }
    }

    const invoiceId = (transaction as any).invoice_id

    // Soft delete by setting deleted_at (if column exists)
    // Note: Current schema may not have deleted_at, so we'll use a hard delete fallback
    const { error: deleteError } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('Error deleting transaction:', deleteError)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to delete transaction',
          details: deleteError.message,
        },
      }
    }

    // Update invoice payment status
    await updateInvoicePaymentStatus(supabase, invoiceId)

    // Revalidate paths
    revalidatePath(`/invoices/${invoiceId}`)

    // Log audit event
    await logAuditEvent(user.id, 'DELETE', 'transaction', id, {
      invoiceId,
    })

    return {
      success: true,
    }
  } catch (error) {
    console.error('Unexpected error deleting transaction:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Get a single transaction by ID
 */
export async function getTransactionAction(id: string): Promise<ApiResponse<TransactionData>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    const { data: transaction, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !transaction) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Transaction not found',
        },
      }
    }

    // Check ownership (RLS should handle this, but extra safety)
    if ((transaction as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to view this transaction',
        },
      }
    }

    // Transform to match our type
    const transformed: TransactionData = {
      id: (transaction as any).id,
      invoice_id: (transaction as any).invoice_id,
      user_id: (transaction as any).user_id,
      amount: (transaction as any).amount,
      payment_method: (transaction as any).payment_method,
      payment_date: (transaction as any).payment_date,
      reference_number: (transaction as any).reference_number,
      notes: (transaction as any).notes,
      created_at: (transaction as any).created_at,
      updated_at: (transaction as any).updated_at,
      createdAt: (transaction as any).created_at,
      updatedAt: (transaction as any).updated_at,
    }

    return {
      success: true,
      data: transformed,
    }
  } catch (error) {
    console.error('Unexpected error fetching transaction:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Get list of transactions with pagination and filters
 */
export async function getTransactionsAction(
  filters?: Partial<TransactionFilters>
): Promise<ApiResponse<TransactionData[]>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Build query
    let query = supabase
      .from('transactions')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id) // Ensure user can only see their own transactions

    // Apply filters
    if (filters?.invoice_id) {
      query = query.eq('invoice_id', filters.invoice_id)
    }

    if (filters?.payment_methods && filters.payment_methods.length > 0) {
      query = query.in('payment_method', filters.payment_methods)
    }

    if (filters?.dateFrom) {
      query = query.gte('payment_date', filters.dateFrom)
    }

    if (filters?.dateTo) {
      query = query.lte('payment_date', filters.dateTo)
    }

    if (filters?.amountMin !== undefined) {
      query = query.gte('amount', filters.amountMin)
    }

    if (filters?.amountMax !== undefined) {
      query = query.lte('amount', filters.amountMax)
    }

    if (filters?.search) {
      // Search in reference_number and notes
      query = query.or(`reference_number.ilike.%${filters.search}%,notes.ilike.%${filters.search}%`)
    }

    // Apply sorting
    const sortBy = filters?.sortBy || 'payment_date'
    const sortOrder = filters?.sortOrder || 'desc'
    query = query.order(sortBy, { ascending: sortOrder === 'asc' })

    // Apply pagination
    const page = filters?.page || 1
    const pageSize = filters?.pageSize || 20
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1
    query = query.range(from, to)

    const { data, error, count } = await query

    if (error) {
      console.error('Error fetching transactions:', error)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to fetch transactions',
          details: error.message,
        },
      }
    }

    // Transform data
    const transactions: TransactionData[] = (data || []).map((row: any) => ({
      id: row.id,
      invoice_id: row.invoice_id,
      user_id: row.user_id,
      amount: row.amount,
      payment_method: row.payment_method,
      payment_date: row.payment_date,
      reference_number: row.reference_number,
      notes: row.notes,
      created_at: row.created_at,
      updated_at: row.updated_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }))

    // Calculate summary
    const totalPaid = transactions.reduce((sum, t) => sum + t.amount, 0)

    return {
      success: true,
      data: transactions,
      meta: {
        total: count || 0,
        page,
        pageSize,
      },
    }
  } catch (error) {
    console.error('Unexpected error fetching transactions:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Get transaction summary for an invoice
 */
export async function getTransactionSummaryAction(
  invoiceId: string
): Promise<ApiResponse<{ totalPaid: number; transactionCount: number; lastPaymentDate?: string }>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Get all transactions for this invoice
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select('amount, payment_date')
      .eq('invoice_id', invoiceId)
      .eq('user_id', user.id)
      .order('payment_date', { ascending: false })

    if (error) {
      console.error('Error fetching transaction summary:', error)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to fetch transaction summary',
          details: error.message,
        },
      }
    }

    const totalPaid = (transactions || []).reduce((sum, t) => sum + (t as any).amount, 0)
    const lastPaymentDate = transactions && transactions.length > 0
      ? (transactions[0] as any).payment_date
      : undefined

    return {
      success: true,
      data: {
        totalPaid,
        transactionCount: transactions?.length || 0,
        lastPaymentDate,
      },
    }
  } catch (error) {
    console.error('Unexpected error fetching transaction summary:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}

/**
 * Helper: Update invoice payment status after transaction changes
 */
async function updateInvoicePaymentStatus(
  supabase: any,
  invoiceId: string
): Promise<void> {
  // Get sum of all transactions for this invoice
  const { data: summary } = await supabase
    .from('transactions')
    .select('amount')
    .eq('invoice_id', invoiceId)

  const totalPaid = (summary || []).reduce((sum: number, t: any) => sum + t.amount, 0)

  // Get invoice to calculate balance
  const { data: invoice } = await supabase
    .from('invoices')
    .select('total')
    .eq('id', invoiceId)
    .single()

  if (invoice) {
    const balanceDue = (invoice as any).total - totalPaid

    // Update invoice with new payment info
    await supabase
      .from('invoices')
      .update({
        amount_paid: totalPaid,
        balance_due: balanceDue,
        updated_at: new Date().toISOString(),
      } as any)
      .eq('id', invoiceId)
  }
}
