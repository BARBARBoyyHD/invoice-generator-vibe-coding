import { Suspense } from 'react'
import { ClientList } from '@/components/clients/client-list'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Clients Management Page
 *
 * Main client management page with:
 * - Client list (table on desktop, cards on mobile)
 * - Add/Edit/Delete operations
 * - Search functionality
 */
export default function ClientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Clients</h1>
        <p className="text-muted-foreground mt-1">
          Manage your client database, update contact information, and track client relationships
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <ClientList />
      </Suspense>
    </div>
  )
}
