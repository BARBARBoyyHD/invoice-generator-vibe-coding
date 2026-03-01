'use client'

import { useCallback, useState } from 'react'
import { useInvoiceStore } from '@/stores/invoice-store'
import { InvoiceFilters } from '@/lib/validations/invoice'
import { getInvoicesAction, getInvoiceAction, updateInvoiceStatusAction, deleteInvoiceAction } from '@/actions/invoices'
import type { Invoice } from '@/stores/invoice-store'

/**
 * Use Invoice Hook
 *
 * Provides a convenient interface for interacting with invoices.
 * Wraps store actions and server actions with error handling.
 *
 * @example
 * ```tsx
 * const { invoices, isLoading, fetchInvoices, updateStatus } = useInvoice()
 *
 * useEffect(() => {
 *   fetchInvoices()
 * }, [])
 *
 * const handleMarkAsPaid = async (id: string) => {
 *   await updateStatus(id, 'paid')
 * }
 * ```
 */
export function useInvoice() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const {
    invoices,
    selectedInvoice,
    fetchInvoices: storeFetchInvoices,
    selectInvoice,
    updateInvoice: storeUpdateInvoice,
    removeInvoice: storeRemoveInvoice,
  } = useInvoiceStore()

  /**
   * Fetch invoices with filters
   */
  const fetchInvoices = useCallback(async (filters?: Partial<InvoiceFilters>) => {
    setIsLoading(true)
    setError(null)
    
    try {
      await storeFetchInvoices(filters)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch invoices'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [storeFetchInvoices])

  /**
   * Get single invoice by ID
   */
  const getInvoice = useCallback(async (id: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await getInvoiceAction(id)
      if (result.success && result.data) {
        selectInvoice(result.data as Invoice)
        return result.data
      } else {
        throw new Error(result.error?.message || 'Failed to fetch invoice')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch invoice'
      setError(errorMessage)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [selectInvoice])

  /**
   * Update invoice status
   */
  const updateStatus = useCallback(async (id: string, status: 'draft' | 'pending' | 'paid' | 'overdue') => {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await updateInvoiceStatusAction(id, status)
      if (result.success) {
        // Update store if we have the invoice
        const invoice = invoices.find(inv => inv.id === id)
        if (invoice) {
          storeUpdateInvoice({ ...invoice, status } as Invoice)
        }
        return true
      } else {
        throw new Error(result.error?.message || 'Failed to update status')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update status'
      setError(errorMessage)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [invoices, storeUpdateInvoice])

  /**
   * Delete invoice
   */
  const deleteInvoice = useCallback(async (id: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await deleteInvoiceAction(id)
      if (result.success) {
        storeRemoveInvoice(id)
        return true
      } else {
        throw new Error(result.error?.message || 'Failed to delete invoice')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete invoice'
      setError(errorMessage)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [storeRemoveInvoice])

  /**
   * Mark invoice as paid
   */
  const markAsPaid = useCallback(async (id: string) => {
    return updateStatus(id, 'paid')
  }, [updateStatus])

  /**
   * Send invoice (mark as pending)
   */
  const sendInvoice = useCallback(async (id: string) => {
    return updateStatus(id, 'pending')
  }, [updateStatus])

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    // State
    invoices,
    selectedInvoice,
    isLoading,
    error,
    
    // Actions
    fetchInvoices,
    getInvoice,
    updateStatus,
    deleteInvoice,
    markAsPaid,
    sendInvoice,
    clearError,
    
    // Store actions (for advanced use)
    selectInvoice,
  }
}
