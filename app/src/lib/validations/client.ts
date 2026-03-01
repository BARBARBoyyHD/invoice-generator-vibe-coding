import { z } from 'zod'

/**
 * Client form validation schema
 */
export const clientFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  company: z.string().optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  taxId: z.string().optional().or(z.literal('')),
  notes: z.string().optional().or(z.literal('')),
})

export type ClientFormData = z.infer<typeof clientFormSchema>

/**
 * Client data interface
 */
export interface Client {
  id: string
  name: string
  email?: string
  company?: string
  address?: string
  phone?: string
  taxId?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

/**
 * API Response type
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
