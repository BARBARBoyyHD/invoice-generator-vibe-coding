'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/custom-dialog'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'
import type { Client } from '@/lib/validations/client'

interface DeleteConfirmationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  client: Client | null
  onDelete: (clientId: string) => void | Promise<void>
}

/**
 * Delete Confirmation Dialog Component
 *
 * Shows confirmation dialog before deleting a client.
 * Warns user if client has associated invoices.
 *
 * Features:
 * - Display client name being deleted
 * - Warning for clients with invoices
 * - Confirm and cancel buttons
 * - Loading state during deletion
 */
export function DeleteConfirmationDialog({
  open,
  onOpenChange,
  client,
  onDelete,
}: DeleteConfirmationDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  // Reset state when dialog closes
  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setIsDeleting(false)
    }
    onOpenChange(newOpen)
  }

  // Handle delete confirmation
  const handleConfirm = async () => {
    if (!client?.id) return

    setIsDeleting(true)

    try {
      await onDelete(client.id)
      toast.success('Client deleted successfully')
      handleOpenChange(false)
    } catch (error) {
      console.error('Delete error:', error)
      toast.error(
        error instanceof Error ? error.message : 'Failed to delete client'
      )
    } finally {
      setIsDeleting(false)
    }
  }

  if (!client) return null

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Delete Client</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this client?
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {/* Client info */}
          <div className="rounded-lg border bg-muted p-4 mb-4">
            <p className="font-semibold">{client.name}</p>
            {client.email && (
              <p className="text-sm text-muted-foreground">{client.email}</p>
            )}
          </div>

          {/* Warning about invoices */}
          <div className="flex items-start gap-3 p-3 bg-destructive/10 rounded-md">
            <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-destructive">
                Warning: This action cannot be undone
              </p>
              <p className="text-xs text-muted-foreground">
                Any invoices associated with this client will have their client reference removed.
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
