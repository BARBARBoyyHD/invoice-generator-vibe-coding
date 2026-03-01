import { ReactNode } from 'react'

interface HeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

/**
 * Page Header component
 * 
 * Displays a page title with optional description and action buttons.
 * Used consistently across all dashboard pages.
 * 
 * @example
 * ```tsx
 * <Header
 *   title="Invoices"
 *   description="Manage your invoices"
 *   actions={
 *     <Button>Create Invoice</Button>
 *   }
 * />
 * ```
 */
export function Header({ title, description, actions }: HeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex-shrink-0 ml-4">
          {actions}
        </div>
      )}
    </div>
  )
}
