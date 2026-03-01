'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireAuth } from './invoices'
import { z } from 'zod'
import { clientFormSchema, type ClientFormData, type Client, type ApiResponse } from '@/lib/validations/client'

/**
 * Get clients with pagination and search
 */
export async function getClientsAction(
  page: number = 1,
  pageSize: number = 20,
  searchQuery?: string
): Promise<ApiResponse<{ clients: Client[]; total: number }>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Build query
    let query = (supabase as any)
      .from('clients')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      // Soft delete filter removed - add deleted_at column if you want soft delete support

    // Apply search filter
    if (searchQuery && searchQuery.trim()) {
      const search = `%${searchQuery.trim()}%`
      query = query.or(`name.ilike.${search},email.ilike.${search},company.ilike.${search}`)
    }

    // Apply sorting
    query = query.order('name', { ascending: true })

    // Apply pagination
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1
    query = query.range(from, to)

    const { data, error, count } = await query

    if (error) throw error

    const clients: Client[] = (data || []).map((row: any) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      company: row.company,
      address: row.address,
      phone: row.phone,
      taxId: row.tax_id,
      notes: row.notes,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      // deletedAt removed - soft delete not enabled
    }))

    return {
      success: true,
      data: {
        clients,
        total: count || 0,
      },
      meta: {
        page,
        pageSize,
        total: count || 0,
      },
    }
  } catch (error) {
    console.error('Failed to fetch clients:', error)
    return {
      success: false,
      error: {
        code: 'FETCH_CLIENTS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to fetch clients',
      },
    }
  }
}

/**
 * Create a new client
 */
export async function createClientAction(formData: ClientFormData): Promise<ApiResponse<Client>> {
  try {
    const user = await requireAuth()
    
    // Validate form data
    const validatedData = clientFormSchema.parse(formData)

    const supabase = await createClient()

    const { data, error } = await (supabase as any)
      .from('clients')
      .insert({
        user_id: user.id,
        name: validatedData.name,
        email: validatedData.email || null,
        phone: validatedData.phone || null,
        company: validatedData.company || null,
        address: validatedData.address || null,
        tax_id: validatedData.taxId || null,
        notes: validatedData.notes || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error

    const client: Client = {
      id: data.id,
      name: data.name,
      email: data.email,
      company: data.company,
      address: data.address,
      phone: data.phone,
      taxId: data.tax_id,
      notes: data.notes,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }

    // Revalidate clients page
    revalidatePath('/clients')

    return {
      success: true,
      data: client,
    }
  } catch (error) {
    console.error('Failed to create client:', error)
    
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.issues,
        },
      }
    }

    return {
      success: false,
      error: {
        code: 'CREATE_CLIENT_ERROR',
        message: error instanceof Error ? error.message : 'Failed to create client',
      },
    }
  }
}

/**
 * Update an existing client
 */
export async function updateClientAction(
  id: string,
  formData: ClientFormData
): Promise<ApiResponse<Client>> {
  try {
    const user = await requireAuth()

    // Validate form data
    const validatedData = clientFormSchema.parse(formData)

    const supabase = await createClient()

    // First, verify the client belongs to the user
    const { data: existingClient, error: fetchError } = await (supabase as any)
      .from('clients')
      .select('user_id')
      .eq('id', id)
      .single()

    if (fetchError) throw fetchError
    if (existingClient?.user_id !== user.id) {
      throw new Error('Unauthorized')
    }

    const { data, error } = await (supabase as any)
      .from('clients')
      .update({
        name: validatedData.name,
        email: validatedData.email || null,
        phone: validatedData.phone || null,
        company: validatedData.company || null,
        address: validatedData.address || null,
        tax_id: validatedData.taxId || null,
        notes: validatedData.notes || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    const client: Client = {
      id: data.id,
      name: data.name,
      email: data.email,
      company: data.company,
      address: data.address,
      phone: data.phone,
      taxId: data.tax_id,
      notes: data.notes,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }

    // Revalidate clients page
    revalidatePath('/clients')

    return {
      success: true,
      data: client,
    }
  } catch (error) {
    console.error('Failed to update client:', error)

    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.issues,
        },
      }
    }

    return {
      success: false,
      error: {
        code: 'UPDATE_CLIENT_ERROR',
        message: error instanceof Error ? error.message : 'Failed to update client',
      },
    }
  }
}

/**
 * Delete a client (soft delete)
 */
export async function deleteClientAction(id: string): Promise<ApiResponse<void>> {
  try {
    const user = await requireAuth()

    const supabase = await createClient()

    // First, verify the client belongs to the user
    const { data: existingClient, error: fetchError } = await (supabase as any)
      .from('clients')
      .select('user_id')
      .eq('id', id)
      .single()

    if (fetchError) throw fetchError
    if (existingClient?.user_id !== user.id) {
      throw new Error('Unauthorized')
    }

    // Check if client has associated invoices
    const { count: invoiceCount } = await (supabase as any)
      .from('invoices')
      .select('id', { count: 'exact', head: true })
      .eq('client_id', id)

    // Hard delete (soft delete removed - add deleted_at column if you want soft delete support)
    const { error } = await (supabase as any)
      .from('clients')
      .delete()
      .eq('id', id)

    if (error) throw error

    // Revalidate clients page
    revalidatePath('/clients')

    return {
      success: true,
      data: undefined,
      meta: {
        total: invoiceCount || 0,
      } as any,
    }
  } catch (error) {
    console.error('Failed to delete client:', error)
    return {
      success: false,
      error: {
        code: 'DELETE_CLIENT_ERROR',
        message: error instanceof Error ? error.message : 'Failed to delete client',
      },
    }
  }
}

/**
 * Get a single client by ID
 */
export async function getClientAction(id: string): Promise<ApiResponse<Client>> {
  try {
    const user = await requireAuth()

    const supabase = await createClient()

    const { data, error } = await (supabase as any)
      .from('clients')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      // Soft delete filter removed - add deleted_at column if you want soft delete support
      .single()

    if (error) throw error

    const client: Client = {
      id: data.id,
      name: data.name,
      email: data.email,
      company: data.company,
      address: data.address,
      phone: data.phone,
      taxId: data.tax_id,
      notes: data.notes,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }

    return {
      success: true,
      data: client,
    }
  } catch (error) {
    console.error('Failed to fetch client:', error)
    return {
      success: false,
      error: {
        code: 'FETCH_CLIENT_ERROR',
        message: error instanceof Error ? error.message : 'Failed to fetch client',
      },
    }
  }
}
