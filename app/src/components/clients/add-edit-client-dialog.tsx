'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/custom-dialog'
import { ClientForm } from './client-form'
import type { Client, ClientFormData } from '@/lib/validations/client'

interface AddEditClientDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  client?: Client | null
  mode: 'create' | 'edit'
  onSuccess: () => void | Promise<void>
}

/**
 * Add/Edit Client Dialog Component
 *
 * Modal dialog for creating and editing clients.
 * Uses custom dialog component (not Radix) to avoid ref composition issues.
 *
 * Features:
 * - Create mode with empty form
 * - Edit mode with pre-filled form
 * - Dynamic title based on mode
 * - Success/error toast notifications
 * - Cancel/close functionality
 */
export function AddEditClientDialog({
  open,
  onOpenChange,
  client,
  mode,
  onSuccess,
}: AddEditClientDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      setIsSubmitting(false)
    }
  }, [open])

  // Handle form submission
  const handleSubmit = async (data: ClientFormData) => {
    setIsSubmitting(true)

    try {
      // Import server action dynamically to avoid SSR issues
      const { createClientAction, updateClientAction } = await import('@/actions/clients')

      let result
      if (mode === 'create') {
        result = await createClientAction(data)
      } else {
        if (!client?.id) {
          throw new Error('Client ID is required for update')
        }
        result = await updateClientAction(client.id, data)
      }

      if (!result.success) {
        const errorMessage = result.error?.message || 'Operation failed'
        console.error('Client action failed:', result.error)
        toast.error(errorMessage)
        return // Don't throw, just return
      }

      toast.success(
        mode === 'create' ? 'Client created successfully!' : 'Client updated successfully!'
      )

      // Close dialog and refresh list
      onOpenChange(false)
      await onSuccess()
    } catch (error) {
      console.error('Client form error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to save client'
      
      // Show more specific error messages
      if (errorMessage.includes('Authentication required')) {
        toast.error('Please log in to create clients')
      } else if (errorMessage.includes('Validation')) {
        toast.error('Please check the form for errors')
      } else {
        toast.error(errorMessage)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  // Prepare default values for edit mode
  const defaultValues = client
    ? {
        name: client.name,
        email: client.email || '',
        phone: client.phone || '',
        company: client.company || '',
        address: client.address || '',
        taxId: client.taxId || '',
        notes: client.notes || '',
      }
    : undefined

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Create New Client' : 'Edit Client'}
          </DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <ClientForm
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            mode={mode}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
