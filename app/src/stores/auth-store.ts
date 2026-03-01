import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, Session } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

/**
 * Authentication store state interface
 */
interface AuthState {
  // State
  user: User | null
  session: Session | null
  isLoading: boolean
  error: string | null

  // Actions
  setUser: (user: User | null) => void
  setSession: (session: Session | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void

  // Auth actions
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (email: string, password: string, fullName?: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>
  updatePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>
  refreshSession: () => Promise<void>
  clearError: () => void
}

/**
 * Authentication Zustand Store
 * 
 * Manages user authentication state across the application.
 * Uses persist middleware to maintain session across page reloads.
 * 
 * @example
 * ```typescript
 * // In a component
 * import { useAuthStore } from '@/stores/auth-store'
 * 
 * const { user, login, logout } = useAuthStore()
 * 
 * const handleLogin = async () => {
 *   const result = await login(email, password)
 *   if (result.success) {
 *     // Handle successful login
 *   }
 * }
 * ```
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      session: null,
      isLoading: false,
      error: null,

      // State setters
      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),

      // Login action
      login: async (email, password) => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          })

          if (error) {
            set({ error: error.message, isLoading: false })
            return { success: false, error: error.message }
          }

          set({
            user: data.user,
            session: data.session,
            isLoading: false,
          })

          return { success: true }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Login failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Signup action
      signup: async (email, password, fullName) => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
              },
            },
          })

          if (error) {
            set({ error: error.message, isLoading: false })
            return { success: false, error: error.message }
          }

          set({
            user: data.user,
            session: data.session,
            isLoading: false,
          })

          return { success: true }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Signup failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Logout action
      logout: async () => {
        try {
          const supabase = createClient()
          await supabase.auth.signOut()
        } catch (error) {
          console.error('Logout error:', error)
        } finally {
          set({
            user: null,
            session: null,
            error: null,
          })
        }
      },

      // Password reset request
      resetPassword: async (email) => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
          })

          if (error) {
            set({ error: error.message, isLoading: false })
            return { success: false, error: error.message }
          }

          set({ isLoading: false })
          return { success: true }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Password reset failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Update password (after reset)
      updatePassword: async (newPassword) => {
        set({ isLoading: true, error: null })

        try {
          const supabase = createClient()
          const { error } = await supabase.auth.updateUser({
            password: newPassword,
          })

          if (error) {
            set({ error: error.message, isLoading: false })
            return { success: false, error: error.message }
          }

          set({ isLoading: false })
          return { success: true }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Password update failed'
          set({ error: errorMessage, isLoading: false })
          return { success: false, error: errorMessage }
        }
      },

      // Refresh session
      refreshSession: async () => {
        try {
          const supabase = createClient()
          const { data: { session } } = await supabase.auth.getSession()

          set({
            user: session?.user ?? null,
            session: session ?? null,
          })
        } catch (error) {
          console.error('Session refresh error:', error)
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        // Only persist user and session, not loading/error states
        user: state.user,
        session: state.session,
      }),
    }
  )
)
