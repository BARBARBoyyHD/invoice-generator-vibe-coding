import { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/layout/Sidebar'
import { Navbar } from '@/components/layout/Navbar'

interface DashboardLayoutProps {
  children: ReactNode
}

/**
 * Dashboard Layout
 * 
 * Protected layout for all dashboard pages.
 * Requires authentication - redirects to login if not authenticated.
 * 
 * Features:
 * - Sidebar navigation (left side, collapsible on mobile)
 * - Top navbar with user menu
 * - Main content area
 */
export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  // Check authentication
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  // Redirect to login if not authenticated
  if (!session) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
