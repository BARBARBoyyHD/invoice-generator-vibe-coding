'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/stores/auth-store'

/**
 * Auth State Listener Component
 * 
 * Initializes auth state on app load and listens for auth state changes.
 * Render this once in the root layout to sync Supabase auth with Zustand store.
 */
export function AuthListener() {
  const { setUser, setSession, setLoading } = useAuthStore()

  useEffect(() => {
    const supabase = createClient()

    // Initialize auth state on mount
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user ?? null)
        setSession(session ?? null)
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setLoading(false)
      }
    }

    initAuth()

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setSession(session ?? null)
    })

    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe()
    }
  }, [setUser, setSession, setLoading])

  return null
}
