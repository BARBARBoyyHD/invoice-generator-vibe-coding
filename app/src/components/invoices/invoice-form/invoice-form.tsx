'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  invoiceFormDataSchema,
  InvoiceFormData,
  validateInvoiceDates,
} from '@/lib/validations/invoice'
import { useInvoiceFormStore } from '@/stores/invoice-form-store'
import { useClientStore } from '@/stores/client-store'
import { createInvoiceAction } from '@/actions/invoices'
import { InvoiceDetailsStep } from './invoice-details-step'
import { LineItemsStep } from './line-items-step'
import { ReviewStep } from './review-step'

/**
 * Get default form data
 */
function getDefaultFormData(): InvoiceFormData {
  return {
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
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
  }
}

/**
 * Invoice Form Component
 * 
 * Multi-step wizard for creating invoices.
 * Steps: 1) Invoice Details, 2) Line Items, 3) Review
 * 
 * Features:
 * - Auto-save draft every 30 seconds
 * - Draft recovery on mount
 * - Progress indicator
 * - Step validation
 * - Loading states
 * - Success/error notifications
 */
export function InvoiceForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasRecoveredDraft, setHasRecoveredDraft] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  // Form store
  const {
    formData,
    setFormData,
    loadDraft,
    resetForm,
    setIsSaving,
    setLastSavedAt,
    isDirty,
    lastSavedAt,
  } = useInvoiceFormStore()

  // Client store
  const { selectedClient, selectClient } = useClientStore()

  // React Hook Form
  const methods = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceFormDataSchema as any),
    defaultValues: getDefaultFormData() as any,
    mode: 'onChange',
  })

  const { handleSubmit, watch, reset } = methods

  // Watch form changes
  const watchedFormData = watch()

  // Initialize form from store on mount (only once)
  useEffect(() => {
    if (!isInitialized) {
      reset(formData)
      setIsInitialized(true)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Sync form changes to store (debounced)
  useEffect(() => {
    if (!isInitialized) return
    
    const timer = setTimeout(() => {
      setFormData(watchedFormData)
    }, 300)

    return () => clearTimeout(timer)
  }, [watchedFormData, setFormData, isInitialized])

  // Load draft on mount
  useEffect(() => {
    const draft = useInvoiceFormStore.getState().formData
    if (draft && lastSavedAt) {
      const age = Date.now() - new Date(lastSavedAt).getTime()
      const sevenDays = 7 * 24 * 60 * 60 * 1000
      
      if (age < sevenDays && isDirty) {
        // Offer to recover draft
        const shouldRecover = window.confirm(
          'You have an unsaved draft from ' + 
          new Date(lastSavedAt).toLocaleString() + 
          '. Would you like to recover it?'
        )
        if (shouldRecover) {
          reset(draft)
          setHasRecoveredDraft(true)
        } else {
          resetForm()
        }
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-save draft every 30 seconds
  useEffect(() => {
    const autoSaveInterval = setInterval(async () => {
      if (isDirty && currentStep < 3) {
        setIsSaving(true)
        // Draft is auto-saved by Zustand persist middleware
        setLastSavedAt(new Date())
        toast.success('Draft saved')
        setIsSaving(false)
      }
    }, 30000)

    return () => clearInterval(autoSaveInterval)
  }, [isDirty, currentStep, setIsSaving, setLastSavedAt])

  // Handle client selection from store (only update if client changed)
  useEffect(() => {
    if (selectedClient) {
      const currentClient = watch().client
      if (currentClient?.id !== selectedClient.id) {
        setFormData({
          client: {
            id: selectedClient.id,
            name: selectedClient.name,
            email: selectedClient.email,
            address: selectedClient.address,
            phone: selectedClient.phone,
          },
        })
      }
    }
  }, [selectedClient]) // Removed setFormData from deps to avoid loops

  // Validate step before proceeding
  const validateStep = useCallback((step: number): boolean => {
    if (step === 1) {
      // Validate dates
      const data = watch()
      // invoice_date removed - uses created_at instead
      if (!data.dueDate) {
        toast.error('Please select a due date')
        return false
      }
      // Check if client is selected (either by ID or name)
      if (!data.client?.id && !data.client?.name) {
        toast.error('Please select a client')
        return false
      }
    }

    if (step === 2) {
      // Validate line items
      const data = watch()
      if (!data.items || data.items.length === 0) {
        toast.error('Please add at least one line item')
        return false
      }
      const hasInvalidItem = data.items.some(
        item => !item.description || item.quantity <= 0 || item.rate < 0
      )
      if (hasInvalidItem) {
        toast.error('Please fill in all line items correctly')
        return false
      }
    }

    return true
  }, [watch])

  // Navigation
  const handleNext = () => {
    console.log('Next button clicked, currentStep:', currentStep)
    console.log('Form state:', {
      invoiceDate: watch().invoiceDate,
      dueDate: watch().dueDate,
      client: watch().client,
    })
    if (validateStep(currentStep)) {
      console.log('Validation passed, moving to step', currentStep + 1)
      setCurrentStep((prev) => Math.min(prev + 1, 3))
    } else {
      console.log('Validation failed')
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  // Submit form
  const onSubmit = async (data: InvoiceFormData) => {
    setIsSubmitting(true)

    try {
      // Apply client from store if selected
      if (selectedClient) {
        data.client = {
          id: selectedClient.id,
          name: selectedClient.name,
          email: selectedClient.email,
          address: selectedClient.address,
          phone: selectedClient.phone,
        }
      }

      const result = await createInvoiceAction(data)

      if (result.success) {
        toast.success('Invoice created successfully!')
        // Reset React Hook Form
        reset(getDefaultFormData())
        // Reset Zustand store
        resetForm()
        // Reset client store
        selectClient(null)
        // Redirect to invoice detail page
        router.push(`/invoices/${result.data?.id}`)
      } else {
        toast.error(result.error?.message || 'Failed to create invoice')
      }
    } catch (error) {
      toast.error('An unexpected error occurred')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <InvoiceDetailsStep />
      case 2:
        return <LineItemsStep />
      case 3:
        return <ReviewStep />
      default:
        return <InvoiceDetailsStep />
    }
  }

  // Progress percentage
  const progress = (currentStep / 3) * 100

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
      >
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Step {currentStep} of 3
              </span>
              {lastSavedAt && (
                <span className="text-xs text-muted-foreground">
                  {isDirty ? 'Unsaved changes' : 'Saved'}{' '}
                  {new Date(lastSavedAt).toLocaleTimeString()}
                </span>
              )}
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <div className="min-h-[400px]">
            {renderStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1 || isSubmitting}
            >
              Back
            </Button>

            <div className="flex gap-2">
              {currentStep < 3 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={isSubmitting}
                >
                  Next
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => handleSubmit(onSubmit)()}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Invoice'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
