import { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
}

/**
 * Auth Layout
 * 
 * Centered card layout for authentication pages (login, signup, reset password).
 * Features dark gradient background as per Stitch design.
 */
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-900 p-4">
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  )
}
