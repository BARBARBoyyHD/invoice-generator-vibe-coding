'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ClientActionsMenu } from './client-actions-menu'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import type { Client } from '@/lib/validations/client'

interface ClientCardProps {
  client: Client
  onView?: (client: Client) => void
  onEdit?: (client: Client) => void
  onDelete?: (client: Client) => void
}

/**
 * Client Card Component (Mobile)
 *
 * Displays client information in a card layout optimized for mobile screens.
 *
 * Features:
 * - Responsive card layout
 * - Action buttons (View, Edit, Delete)
 * - Touch-friendly interactions
 * - Essential info display
 */
export function ClientCard({
  client,
  onView,
  onEdit,
  onDelete,
}: ClientCardProps) {
  const handleDelete = () => {
    onDelete?.(client)
  }

  return (
    <Card className="p-4">
      <CardContent className="p-0 space-y-3">
        {/* Header with name and actions */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg">{client.name}</h3>
            {client.company && (
              <p className="text-sm text-muted-foreground">{client.company}</p>
            )}
          </div>
          <ClientActionsMenu
            client={client}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>

        {/* Contact info */}
        <div className="space-y-2">
          {client.email && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground w-16">Email:</span>
              <span className="text-primary">{client.email}</span>
            </div>
          )}
          {client.phone && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground w-16">Phone:</span>
              <span>{client.phone}</span>
            </div>
          )}
          {client.address && (
            <div className="flex items-start gap-2 text-sm">
              <span className="text-muted-foreground w-16">Address:</span>
              <span className="text-muted-foreground">{client.address}</span>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-3 border-t">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onView?.(client)}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onEdit?.(client)}
          >
            <Pencil className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-destructive"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
