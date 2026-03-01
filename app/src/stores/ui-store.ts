import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * UI store state interface
 */
interface UIState {
  // Sidebar state
  isSidebarOpen: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void

  // Modal state
  activeModal: string | null
  openModal: (modalId: string) => void
  closeModal: () => void

  // Loading state
  isLoading: boolean
  setLoading: (loading: boolean) => void

  // Toast/Notification state
  toast: {
    show: boolean
    message: string
    type: 'success' | 'error' | 'info' | 'warning'
  } | null
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void
  hideToast: () => void

  // Theme state (for future dark/light mode)
  theme: 'dark' | 'light'
  toggleTheme: () => void
  setTheme: (theme: 'dark' | 'light') => void
}

/**
 * UI Zustand Store
 * 
 * Manages global UI state across the application.
 * Handles sidebar, modals, loading states, and notifications.
 * 
 * @example
 * ```typescript
 * // In a component
 * import { useUIStore } from '@/stores/ui-store'
 * 
 * const { isSidebarOpen, toggleSidebar, showToast } = useUIStore()
 * 
 * const handleAction = () => {
 *   // Do something
 *   showToast('Action completed successfully!', 'success')
 * }
 * ```
 */
export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Initial state
      isSidebarOpen: true,
      activeModal: null,
      isLoading: false,
      toast: null,
      theme: 'dark', // Default to dark theme as per Stitch design

      // Sidebar actions
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),

      // Modal actions
      openModal: (modalId) => set({ activeModal: modalId }),
      closeModal: () => set({ activeModal: null }),

      // Loading actions
      setLoading: (isLoading) => set({ isLoading }),

      // Toast actions
      showToast: (message, type = 'info') => set({
        toast: { show: true, message, type },
      }),
      hideToast: () => set({ toast: null }),

      // Theme actions
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'dark' ? 'light' : 'dark',
      })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        // Persist sidebar state and theme
        isSidebarOpen: state.isSidebarOpen,
        theme: state.theme,
      }),
    }
  )
)
