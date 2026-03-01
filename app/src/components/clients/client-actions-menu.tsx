'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/custom-dropdown-menu'
import { MoreVertical, Eye, Pencil, Trash2, User } from 'lucide-react'
import type { Client } from '@/lib/validations/client'

interface ClientActionsMenuProps {
  client: Client
  onView?: (client: Client) => void
  onEdit?: (client: Client) => void
  onDelete?: (client: Client) => void
}

/**
 * Client Actions Menu Component
 *
 * Dropdown menu with client actions (View, Edit, Delete).
 * Uses custom dropdown-menu component to avoid Radix Slot issues.
 *
 * Features:
 * - View client details
 * - Edit client information
 * - Delete client with confirmation
 * - Responsive positioning
 */
export function ClientActionsMenu({
  client,
  onView,
  onEdit,
  onDelete,
}: ClientActionsMenuProps) {
  const [open, setOpen] = useState(false)

  const handleTriggerClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setOpen(!open)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleTriggerClick}
          aria-expanded={open}
          aria-haspopup="menu"
        >
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">Actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {/* View action */}
        <DropdownMenuItem onClick={() => onView?.(client)}>
          <User className="mr-2 h-4 w-4" />
          View
        </DropdownMenuItem>

        {/* Edit action */}
        <DropdownMenuItem onClick={() => onEdit?.(client)}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Delete action */}
        <DropdownMenuItem
          onClick={() => onDelete?.(client)}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
