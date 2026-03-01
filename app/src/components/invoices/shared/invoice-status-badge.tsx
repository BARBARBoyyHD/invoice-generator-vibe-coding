'use client'

import { Badge } from '@/components/ui/badge'

/**
 * Invoice status configuration
 */
const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; className: string; icon: string }> = {
  draft: {
    label: 'Draft',
    variant: 'secondary',
    className: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    icon: '📝',
  },
  pending: {
    label: 'Pending',
    variant: 'outline',
    className: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    icon: '⏳',
  },
  paid: {
    label: 'Paid',
    variant: 'default',
    className: 'bg-green-500/20 text-green-300 border-green-500/30',
    icon: '✅',
  },
  overdue: {
    label: 'Overdue',
    variant: 'destructive',
    className: 'bg-red-500/20 text-red-300 border-red-500/30',
    icon: '⚠️',
  },
  cancelled: {
    label: 'Cancelled',
    variant: 'outline',
    className: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    icon: '❌',
  },
}

interface InvoiceStatusBadgeProps {
  status: string
  className?: string
  showLabel?: boolean
}

/**
 * Invoice Status Badge Component
 *
 * Displays a colored badge with icon representing the invoice status.
 * Follows Stitch design patterns (dark theme, consistent colors).
 *
 * @example
 * ```tsx
 * <InvoiceStatusBadge status="paid" />
 * <InvoiceStatusBadge status="pending" showLabel={false} />
 * ```
 */
export function InvoiceStatusBadge({ status, className = '', showLabel = true }: InvoiceStatusBadgeProps) {
  const config = statusConfig[status.toLowerCase()] || statusConfig.draft

  if (!showLabel) {
    return (
      <span className={`text-lg ${className}`} title={config.label}>
        {config.icon}
      </span>
    )
  }

  return (
    <Badge
      variant={config.variant}
      className={`${config.className} ${className} font-medium`}
    >
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </Badge>
  )
}
