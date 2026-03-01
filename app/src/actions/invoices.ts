'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { InvoiceFormData, InvoiceFilters, invoiceFormDataSchema, calculateInvoiceTotals } from '@/lib/validations/invoice'

/**
 * API Response types
 */
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
  meta?: {
    total?: number
    page?: number
    pageSize?: number
  }
}

/**
 * Get current user from session
 * Returns null if not authenticated
 */
export async function getCurrentUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }
  
  return {
    id: user.id,
    email: user.email,
  }
}

/**
 * Log audit event
 * Records user actions for audit trail
 */
export async function logAuditEvent(
  userId: string,
  action: string,
  entityType: string,
  entityId: string,
  details?: any
) {
  try {
    const supabase = await createClient()
    // Note: audit_logs table may not exist yet - this is optional
    // Uncomment when audit_logs table is created in Supabase
    /*
    await supabase.from('audit_logs').insert({
      user_id: userId,
      action,
      entity_type: entityType,
      entity_id: entityId,
      details,
      created_at: new Date().toISOString(),
    })
    */
    // For now, just log to console
    console.log('Audit event:', { userId, action, entityType, entityId, details })
  } catch (error) {
    // Don't fail the main operation if audit logging fails
    console.error('Failed to log audit event:', error)
  }
}

/**
 * Require authentication - throws error if not authenticated
 */
export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Authentication required')
  }
  return user
}

/**
 * Generate next invoice number
 * Format: INV-YYYY-NNN
 */
async function generateInvoiceNumber(userId: string): Promise<string> {
  const supabase = await createClient()
  const year = new Date().getFullYear()
  const prefix = `INV-${year}-`
  
  // Get the last invoice number for this year
  const { data } = await supabase
    .from('invoices')
    .select('invoice_number')
    .eq('user_id', userId)
    .like('invoice_number', `${prefix}%`)
    .order('invoice_number', { ascending: false })
    .limit(1)
    .single()
  
  if (data && (data as any).invoice_number) {
    // Extract the number part and increment
    const lastNumber = parseInt((data as any).invoice_number.split('-')[2], 10)
    const nextNumber = lastNumber + 1
    return `${prefix}${String(nextNumber).padStart(3, '0')}`
  }
  
  // First invoice of the year
  return `${prefix}001`
}

/**
 * Create a new invoice
 */
export async function createInvoiceAction(
  data: InvoiceFormData
): Promise<ApiResponse<{ id: string; invoiceNumber: string }>> {
  try {
    // Authenticate user
    const user = await requireAuth()
    
    // Validate form data
    const validation = invoiceFormDataSchema.safeParse(data)
    if (!validation.success) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid form data',
          details: validation.error.issues,
        },
      }
    }
    
    const supabase = await createClient()
    
    // Generate invoice number
    const invoiceNumber = await generateInvoiceNumber(user.id)
    
    // Calculate totals
    const totals = calculateInvoiceTotals(
      data.items,
      data.taxRate,
      data.useDpPercentage,
      data.dpPercentage,
      data.dpFixedAmount
    )
    
    // Insert invoice
    const itemsWithPrice = data.items.map(item => ({
      ...item,
      price: item.rate, // Map 'rate' to 'price' for database trigger compatibility
    }))

    const { data: invoice, error } = await supabase
      .from('invoices')
      .insert({
        user_id: user.id,
        invoice_number: invoiceNumber,
        // invoice_date removed - use created_at instead
        due_date: data.dueDate,
        client_id: data.client.id || null,
        client_name: data.client.name,
        client_email: data.client.email,
        items: itemsWithPrice,
        subtotal: totals.subtotal,
        tax_rate: data.taxRate,
        tax_amount: totals.taxAmount,
        total: totals.total,
        amount_paid: 0,
        balance_due: totals.total,
        payment_type: data.paymentType || 'full',
        payment_percentage: data.paymentType === 'dp' ? (data.dpPercentage || 0) : (data.paymentType === 'milestone' ? 50 : 100),
        status: data.status || 'draft',
        notes: data.notes,
        template_id: 'default',
        metadata: {},
      } as any)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating invoice:', error)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to create invoice',
          details: error.message,
        },
      }
    }
    
    // Revalidate invoice list page
    revalidatePath('/invoices')
    
    // Log audit event
    await logAuditEvent(user.id, 'CREATE', 'invoice', (invoice as any).id, {
      invoiceNumber: (invoice as any).invoice_number,
      total: totals.total,
    })
    
    return {
      success: true,
      data: {
        id: (invoice as any).id,
        invoiceNumber: (invoice as any).invoice_number,
      },
    }
  } catch (error) {
    console.error('Unexpected error creating invoice:', error)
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
 * Update an existing invoice
 * Status-based restrictions apply:
 * - Draft: fully editable
 * - Pending: only notes/terms editable
 * - Paid: locked (not editable)
 * - Overdue: only notes/terms editable
 */
export async function updateInvoiceAction(
  id: string,
  data: Partial<InvoiceFormData>
): Promise<ApiResponse> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()
    
    // Get existing invoice to check status
    const { data: existingInvoice, error: fetchError } = await supabase
      .from('invoices')
      .select('status, user_id')
      .eq('id', id)
      .single()
    
    if (fetchError || !existingInvoice) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Invoice not found',
        },
      }
    }
    
    // Check ownership (RLS should handle this, but extra safety)
    if ((existingInvoice as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to edit this invoice',
        },
      }
    }

    // Status-based restrictions
    const status = (existingInvoice as any).status as 'draft' | 'pending' | 'paid' | 'overdue'
    
    if (status === 'paid') {
      return {
        success: false,
        error: {
          code: 'LOCKED',
          message: 'Paid invoices cannot be edited',
        },
      }
    }
    
    // For pending/overdue, only allow notes updates
    if (status === 'pending' || status === 'overdue') {
      const allowedUpdates: Partial<InvoiceFormData> = {}
      if ('notes' in data) allowedUpdates.notes = data.notes
      if ('paymentType' in data) allowedUpdates.paymentType = data.paymentType

      // If trying to update other fields, reject
      const hasRestrictedUpdates = Object.keys(data).some(
        key => !['notes', 'paymentType'].includes(key)
      )

      if (hasRestrictedUpdates) {
        return {
          success: false,
          error: {
            code: 'RESTRICTED',
            message: 'Only notes and payment type can be edited for pending/overdue invoices',
          },
        }
      }

      data = allowedUpdates
    }
    
    // Build update object
    const updateData: any = {}

    if (data.dueDate) updateData.due_date = data.dueDate
    if (data.client) {
      updateData.client_id = data.client.id || null
      updateData.client_name = data.client.name
      updateData.client_email = data.client.email
    }
    if (data.items) {
      // Map 'rate' to 'price' for database trigger compatibility
      updateData.items = data.items.map(item => ({
        ...item,
        price: item.rate,
      }))
    }
    if (data.taxRate !== undefined) updateData.tax_rate = data.taxRate
    if (data.notes !== undefined) updateData.notes = data.notes
    if (data.paymentType !== undefined) {
      updateData.payment_type = data.paymentType
      updateData.payment_percentage = data.paymentType === 'dp' ? (data.dpPercentage || 0) : (data.paymentType === 'milestone' ? 50 : 100)
    }
    if (data.status) updateData.status = data.status

    // Recalculate totals if items or tax changed
    if (data.items || typeof data.taxRate === 'number') {
      const items = data.items || (existingInvoice as any).items || []
      const taxRate = typeof data.taxRate === 'number' ? data.taxRate : (existingInvoice as any).tax_rate || 0

      const totals = calculateInvoiceTotals(items, taxRate, false, 0, 0)
      updateData.subtotal = totals.subtotal
      updateData.tax_amount = totals.taxAmount
      updateData.total = totals.total
    }
    
    // Update invoice
    const { error: updateError } = await (supabase as any)
      .from('invoices')
      .update(updateData)
      .eq('id', id)
    
    if (updateError) {
      console.error('Error updating invoice:', updateError)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to update invoice',
          details: updateError.message,
        },
      }
    }
    
    // Revalidate paths
    revalidatePath('/invoices')
    revalidatePath(`/invoices/${id}`)
    
    // Log audit event
    await logAuditEvent(user.id, 'UPDATE', 'invoice', id, {
      status: data.status,
    })
    
    return {
      success: true,
    }
  } catch (error) {
    console.error('Unexpected error updating invoice:', error)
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
 * Soft delete an invoice
 * Only drafts can be deleted, pending/paid are archived instead
 */
export async function deleteInvoiceAction(id: string): Promise<ApiResponse> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()
    
    // Get invoice to check status
    const { data: invoice, error: fetchError } = await supabase
      .from('invoices')
      .select('status, user_id')
      .eq('id', id)
      .single()
    
    if (fetchError || !invoice) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Invoice not found',
        },
      }
    }
    
    // Check ownership
    if ((invoice as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to delete this invoice',
        },
      }
    }

    const status = (invoice as any).status as string
    
    // For paid invoices, prevent deletion
    if (status === 'paid') {
      return {
        success: false,
        error: {
          code: 'CANNOT_DELETE_PAID',
          message: 'Paid invoices cannot be deleted',
        },
      }
    }
    
    // Soft delete by setting status to 'cancelled' or using a deleted flag
    // For now, we'll use a status change to 'cancelled'
    const { error: deleteError } = await (supabase as any)
      .from('invoices')
      .update({
        status: 'cancelled',
        deleted_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
    
    if (deleteError) {
      console.error('Error deleting invoice:', deleteError)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to delete invoice',
          details: deleteError.message,
        },
      }
    }
    
    // Revalidate paths
    revalidatePath('/invoices')
    
    // Log audit event
    await logAuditEvent(user.id, 'DELETE', 'invoice', id, {
      previousStatus: status,
    })
    
    return {
      success: true,
    }
  } catch (error) {
    console.error('Unexpected error deleting invoice:', error)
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
 * Get a single invoice by ID
 * Includes amount_paid and balance_due calculated from transactions
 */
export async function getInvoiceAction(id: string): Promise<ApiResponse<any>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    const { data: invoice, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !invoice) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Invoice not found',
        },
      }
    }

    // Calculate amount_paid from transactions
    const { data: transactions, error: transactionsError } = await supabase
      .from('transactions')
      .select('amount')
      .eq('invoice_id', id)

    const amountPaid = transactionsError ? 0 : (transactions || []).reduce((sum, t) => sum + (t as any).amount, 0)
    const balanceDue = (invoice as any).total - amountPaid

    // Transform to match our type
    const transformed = {
      id: (invoice as any).id,
      invoiceNumber: (invoice as any).invoice_number,
      invoiceDate: (invoice as any).created_at, // Uses created_at as invoice date
      dueDate: (invoice as any).due_date,
      clientId: (invoice as any).client_id,
      clientName: (invoice as any).client_name,
      clientEmail: (invoice as any).client_email,
      clientAddress: (invoice as any).client_address,
      clientPhone: (invoice as any).client_phone,
      items: (invoice as any).items || [],
      subtotal: (invoice as any).subtotal,
      taxRate: (invoice as any).tax_rate,
      taxAmount: (invoice as any).tax_amount,
      useDpPercentage: (invoice as any).use_dp_percentage,
      dpPercentage: (invoice as any).dp_percentage,
      dpFixedAmount: (invoice as any).dp_fixed_amount,
      dpAmount: (invoice as any).dp_amount,
      total: (invoice as any).total,
      amount_paid: amountPaid,
      balance_due: balanceDue,
      status: (invoice as any).status,
      paymentTerms: (invoice as any).payment_terms,
      notes: (invoice as any).notes,
      createdAt: (invoice as any).created_at,
      updatedAt: (invoice as any).updated_at,
    }

    return {
      success: true,
      data: transformed,
    }
  } catch (error) {
    console.error('Unexpected error fetching invoice:', error)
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
 * Get list of invoices with pagination and filters
 */
export async function getInvoicesAction(
  filters?: Partial<InvoiceFilters>
): Promise<ApiResponse<any[]>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()
    
    // Build query
    let query = supabase
      .from('invoices')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id) // Ensure user can only see their own invoices
    
    // Apply filters
    if (filters?.status && filters.status.length > 0) {
      query = query.in('status', filters.status)
    }
    
    if (filters?.clientId) {
      query = query.eq('client_id', filters.clientId)
    }
    
    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom)
    }
    
    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo)
    }
    
    if (filters?.search) {
      query = query.or(`invoice_number.ilike.%${filters.search}%,client_name.ilike.%${filters.search}%`)
    }
    
    // Exclude cancelled/deleted invoices
    query = query.neq('status', 'cancelled')
    
    // Apply sorting
    const sortBy = filters?.sortBy || 'created_at'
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
      console.error('Error fetching invoices:', error)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to fetch invoices',
          details: error.message,
        },
      }
    }
    
    // Transform data
    const invoices = await Promise.all((data || []).map(async (row: any) => {
      // Calculate amount_paid from transactions for each invoice
      const { data: txns, error: txError } = await supabase
        .from('transactions')
        .select('amount')
        .eq('invoice_id', row.id)

      const amountPaid = txError ? 0 : (txns || []).reduce((sum, t) => sum + (t as any).amount, 0)

      // Calculate totals from items on the frontend
      const items = row.items || []
      const calculatedSubtotal = items.reduce(
        (sum: number, item: any) => sum + (item.quantity * item.rate),
        0
      )
      const calculatedTaxAmount = calculatedSubtotal * ((row.tax_rate || 0) / 100)
      const calculatedDP = row.dp_amount || 0
      const calculatedTotal = calculatedSubtotal + calculatedTaxAmount - calculatedDP

      return {
        id: row.id,
        invoiceNumber: row.invoice_number,
        invoiceDate: row.created_at, // Uses created_at as invoice date
        dueDate: row.due_date,
        clientId: row.client_id,
        clientName: row.client_name,
        clientEmail: row.client_email,
        clientAddress: row.client_address,
        clientPhone: row.client_phone,
        items: items,
        subtotal: calculatedSubtotal,
        taxRate: row.tax_rate || 0,
        taxAmount: calculatedTaxAmount,
        useDpPercentage: row.use_dp_percentage || false,
        dpPercentage: row.dp_percentage || 0,
        dpFixedAmount: row.dp_fixed_amount || 0,
        dpAmount: calculatedDP,
        total: calculatedTotal,
        amount_paid: amountPaid,
        balance_due: calculatedTotal - amountPaid,
        status: row.status,
        paymentTerms: row.payment_terms,
        notes: row.notes,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }
    }))
    
    return {
      success: true,
      data: invoices,
      meta: {
        total: count || 0,
        page,
        pageSize,
      },
    }
  } catch (error) {
    console.error('Unexpected error fetching invoices:', error)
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
 * Update invoice status
 * Helper action for status transitions
 */
export async function updateInvoiceStatusAction(
  id: string,
  status: 'draft' | 'pending' | 'paid' | 'overdue'
): Promise<ApiResponse> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()
    
    // Get existing invoice
    const { data: existingInvoice, error: fetchError } = await supabase
      .from('invoices')
      .select('status, user_id')
      .eq('id', id)
      .single()
    
    if (fetchError || !existingInvoice) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Invoice not found',
        },
      }
    }
    
    // Check ownership
    if ((existingInvoice as any).user_id !== user.id) {
      return {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to modify this invoice',
        },
      }
    }

    // Validate status transition
    const currentStatus = (existingInvoice as any).status as string
    
    // Paid invoices are locked
    if (currentStatus === 'paid' && status !== 'paid') {
      return {
        success: false,
        error: {
          code: 'LOCKED',
          message: 'Cannot change status of paid invoice',
        },
      }
    }
    
    // Update status
    const { error: updateError } = await (supabase as any)
      .from('invoices')
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
    
    if (updateError) {
      console.error('Error updating invoice status:', updateError)
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'Failed to update invoice status',
          details: updateError.message,
        },
      }
    }
    
    // Revalidate paths
    revalidatePath('/invoices')
    revalidatePath(`/invoices/${id}`)
    
    // Log audit event
    await logAuditEvent(user.id, 'STATUS_CHANGE', 'invoice', id, {
      fromStatus: currentStatus,
      toStatus: status,
    })
    
    return {
      success: true,
    }
  } catch (error) {
    console.error('Unexpected error updating invoice status:', error)
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
    }
  }
}
