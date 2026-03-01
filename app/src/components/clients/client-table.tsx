'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ClientActionsMenu } from './client-actions-menu'
import type { Client } from '@/lib/validations/client'

interface ClientTableProps {
  clients: Client[]
  onView?: (client: Client) => void
  onEdit?: (client: Client) => void
  onDelete?: (client: Client) => void
}

/**
 * Client Table Component (Desktop)
 *
 * Displays clients in a table layout optimized for desktop screens.
 *
 * Features:
 * - Responsive table layout
 * - Actions menu for each client
 * - Hover effects on rows
 * - Empty state handling
 */
export function ClientTable({
  clients,
  onView,
  onEdit,
  onDelete,
}: ClientTableProps) {
  if (clients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">No clients found</p>
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[250px]">Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Company</TableHead>
          <TableHead className="w-[50px]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {clients.map((client) => (
          <TableRow
            key={client.id}
            className="cursor-pointer hover:bg-muted/50"
            onClick={() => onView?.(client)}
          >
            <TableCell className="font-medium">
              {client.name}
            </TableCell>
            <TableCell>
              {client.email || (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>
              {client.phone || (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>
              {client.company || (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell onClick={(e) => e.stopPropagation()}>
              <ClientActionsMenu
                client={client}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
