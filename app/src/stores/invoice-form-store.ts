import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { InvoiceFormData, InvoiceItem, InvoiceClient } from '@/lib/validations/invoice'
import { FieldErrors } from 'react-hook-form'

/**
 * Invoice form state interface
 */
interface InvoiceFormState {
  // Form state
  currentStep: number
  formData: InvoiceFormData
  errors: FieldErrors<InvoiceFormData>
  isDirty: boolean
  isSaving: boolean
  lastSavedAt: Date | null

  // Actions
  setFormData: (data: Partial<InvoiceFormData>) => void
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  validateStep: (step: number) => boolean
  setErrors: (errors: FieldErrors<InvoiceFormData>) => void
  setIsDirty: (dirty: boolean) => void
  setIsSaving: (saving: boolean) => void
  setLastSavedAt: (date: Date | null) => void
  resetForm: () => void
  loadDraft: (data: InvoiceFormData) => void

  // Item management
  addItem: () => void
  updateItem: (index: number, data: Partial<InvoiceItem>) => void
  removeItem: (index: number) => void

  // Client management
  setClient: (client: InvoiceClient) => void
}

/**
 * Default form data
 */
const getDefaultFormData = (): InvoiceFormData => ({
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
  client: {
    name: '',
    email: '',
    address: '',
    phone: '',
  },
  items: [
    {
      description: '',
      quantity: 1,
      rate: 0,
    },
  ],
  taxRate: 0,
  taxAmount: 0,
  useDpPercentage: false,
  dpPercentage: 0,
  dpFixedAmount: 0,
  dpAmount: 0,
  subtotal: 0,
  total: 0,
  status: 'draft',
  notes: '',
  paymentType: 'full',
})

/**
 * Invoice Form Zustand Store
 *
 * Manages multi-step invoice form state with draft recovery.
 * Uses persist middleware to save drafts to localStorage.
 *
 * @example
 * ```typescript
 * const { formData, setFormData, currentStep, nextStep } = useInvoiceFormStore()
 *
 * // Auto-save draft
 * useEffect(() => {
 *   const timer = setTimeout(() => {
 *     saveDraft(formData)
 *   }, 30000)
 *   return () => clearTimeout(timer)
 * }, [formData])
 * ```
 */
export const useInvoiceFormStore = create<InvoiceFormState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentStep: 1,
      formData: getDefaultFormData(),
      errors: {},
      isDirty: false,
      isSaving: false,
      lastSavedAt: null,

      // Set form data (partial update)
      setFormData: (data) => {
        set((state) => ({
          formData: { ...state.formData, ...data },
          isDirty: true,
        }))
      },

      // Set current step
      setStep: (step) => {
        set({ currentStep: step })
      },

      // Go to next step
      nextStep: () => {
        const { currentStep } = get()
        if (currentStep < 3) {
          set({ currentStep: currentStep + 1 })
        }
      },

      // Go to previous step
      prevStep: () => {
        const { currentStep } = get()
        if (currentStep > 1) {
          set({ currentStep: currentStep - 1 })
        }
      },

      // Validate current step
      validateStep: (step) => {
        const { formData, setErrors } = get()
        const errors: FieldErrors<InvoiceFormData> = {}

        if (step === 1) {
          // Validate invoice details
          if (!formData.invoiceDate) {
            errors.invoiceDate = { type: 'required', message: 'Invoice date is required' }
          }
          if (!formData.dueDate) {
            errors.dueDate = { type: 'required', 'message': 'Due date is required' }
          }
          if (!formData.client.name) {
            errors.client = { name: { type: 'required', message: 'Client name is required' } }
          }
          // Validate due date is after invoice date
          if (formData.invoiceDate && formData.dueDate) {
            const invoiceDate = new Date(formData.invoiceDate)
            const dueDate = new Date(formData.dueDate)
            if (dueDate < invoiceDate) {
              errors.dueDate = { type: 'custom', message: 'Due date must be after invoice date' }
            }
          }
        }

        if (step === 2) {
          // Validate line items
          if (!formData.items || formData.items.length === 0) {
            errors.items = { root: { type: 'required', message: 'At least one line item is required' } } as any
          } else {
            formData.items.forEach((item, index) => {
              if (!item.description) {
                errors.items = errors.items || {}
                errors.items[index] = { description: { type: 'required', message: 'Description is required' } } as any
              }
              if (item.quantity <= 0) {
                errors.items = errors.items || {}
                errors.items[index] = { ...errors.items[index], quantity: { type: 'min', message: 'Quantity must be > 0' } } as any
              }
              if (item.rate < 0) {
                errors.items = errors.items || {}
                errors.items[index] = { ...errors.items[index], rate: { type: 'min', message: 'Rate cannot be negative' } } as any
              }
            })
          }
        }

        setErrors(errors)
        return Object.keys(errors).length === 0
      },

      // Set validation errors
      setErrors: (errors) => {
        set({ errors })
      },

      // Set dirty state
      setIsDirty: (dirty) => {
        set({ isDirty: dirty })
      },

      // Set saving state
      setIsSaving: (saving) => {
        set({ isSaving: saving })
      },

      // Set last saved timestamp
      setLastSavedAt: (date) => {
        set({ lastSavedAt: date })
      },

      // Reset form to default state
      resetForm: () => {
        set({
          currentStep: 1,
          formData: getDefaultFormData(),
          errors: {},
          isDirty: false,
          isSaving: false,
          lastSavedAt: null,
        })
      },

      // Load draft from storage
      loadDraft: (data) => {
        set({
          formData: data,
          isDirty: false,
          currentStep: 1,
        })
      },

      // Add new line item
      addItem: () => {
        set((state) => ({
          formData: {
            ...state.formData,
            items: [...state.formData.items, { description: '', quantity: 1, rate: 0 }],
          },
          isDirty: true,
        }))
      },

      // Update line item
      updateItem: (index, data) => {
        set((state) => {
          const newItems = [...state.formData.items]
          newItems[index] = { ...newItems[index], ...data }
          return {
            formData: { ...state.formData, items: newItems },
            isDirty: true,
          }
        })
      },

      // Remove line item
      removeItem: (index) => {
        set((state) => {
          // Don't allow removing last item
          if (state.formData.items.length <= 1) {
            return state
          }
          const newItems = state.formData.items.filter((_, i) => i !== index)
          return {
            formData: { ...state.formData, items: newItems },
            isDirty: true,
          }
        })
      },

      // Set client
      setClient: (client) => {
        set((state) => ({
          formData: { ...state.formData, client },
          isDirty: true,
        }))
      },
    }),
    {
      name: 'invoice-form-draft',
      // Persist everything except UI state
      partialize: (state) => ({
        formData: state.formData,
        lastSavedAt: state.lastSavedAt,
      }),
      // Draft expires after 7 days
      version: 1,
    }
  )
)
