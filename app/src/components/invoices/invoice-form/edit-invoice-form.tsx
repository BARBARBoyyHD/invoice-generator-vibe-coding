'use client'

import { useState } from 'react'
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
import { updateInvoiceAction } from '@/actions/invoices'
import { InvoiceDetailsStep } from './invoice-details-step'
import { LineItemsStep } from './line-items-step'
import { ReviewStep } from './review-step'
import type { Invoice } from '@/stores/invoice-store'

interface EditInvoiceFormProps {
  initialData: Invoice
}

/**
 * Edit Invoice Form Component
 * 
 * Multi-step wizard for editing existing invoices.
 * Similar to InvoiceForm but with edit mode and status restrictions.
 */
export function EditInvoiceForm({ initialData }: EditInvoiceFormProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form store - for reset only
  const { resetForm } = useInvoiceFormStore()

  // Client store
  const { selectedClient, selectClient } = useClientStore()

  // React Hook Form
  const methods = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceFormDataSchema as any),
    defaultValues: {
      invoiceDate: initialData.invoiceDate,
      dueDate: initialData.dueDate,
      client: {
        id: initialData.clientId || '',
        name: initialData.clientName,
        email: initialData.clientEmail || '',
        address: initialData.clientAddress || '',
        phone: initialData.clientPhone || '',
      },
      items: initialData.items || [],
      taxRate: initialData.taxRate || 0,
      taxAmount: initialData.taxAmount || 0,
      useDpPercentage: initialData.useDpPercentage || false,
      dpPercentage: initialData.dpPercentage || 0,
      dpFixedAmount: initialData.dpFixedAmount || 0,
      dpAmount: initialData.dpAmount || 0,
      subtotal: initialData.subtotal || 0,
      total: initialData.total || 0,
      status: initialData.status || 'draft',
      notes: initialData.notes || '',
      paymentType: initialData.paymentType || 'full',
    } as any,
    mode: 'onChange',
  })

  const { handleSubmit, watch, reset } = methods

  // Validate step before proceeding
  const validateStep = (step: number): boolean => {
    if (step === 1) {
      const data = watch()
      if (!data.invoiceDate || !data.dueDate) {
        toast.error('Please fill in all required fields')
        return false
      }
      if (!validateInvoiceDates(data)) {
        toast.error('Due date must be after invoice date')
        return false
      }
      if (!data.client?.name) {
        toast.error('Please select a client')
        return false
      }
    }
    
    if (step === 2) {
      const data = watch()
      if (!data.items || data.items.length === 0) {
        toast.error('Please add at least one line item')
        return false
      }
    }
    
    return true
  }

  // Navigation
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3))
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  // Submit form (update)
  const onSubmit = async (data: InvoiceFormData) => {
    setIsSubmitting(true)
    
    try {
      if (selectedClient) {
        data.client = {
          id: selectedClient.id,
          name: selectedClient.name,
          email: selectedClient.email,
          address: selectedClient.address,
          phone: selectedClient.phone,
        }
      }

      const result = await updateInvoiceAction(initialData.id, data)
      
      if (result.success) {
        toast.success('Invoice updated successfully!')
        resetForm()
        selectClient(null)
        router.push(`/invoices/${initialData.id}`)
      } else {
        toast.error(result.error?.message || 'Failed to update invoice')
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
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleSubmit(onSubmit)()}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Saving...' : 'Update Invoice'}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
