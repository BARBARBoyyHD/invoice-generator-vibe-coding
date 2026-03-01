'use client'

import { useEffect } from 'react'
import { useForm, Controller, UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { clientFormSchema, type ClientFormData } from '@/lib/validations/client'

interface ClientFormProps {
  form?: UseFormReturn<ClientFormData>
  defaultValues?: ClientFormData
  onSubmit: (data: ClientFormData) => void | Promise<void>
  isSubmitting?: boolean
  mode?: 'create' | 'edit'
}

/**
 * Client Form Component
 *
 * Reusable form for creating and editing clients.
 * Can be used with external form control (React Hook Form) or standalone.
 *
 * Features:
 * - Zod validation
 * - Real-time validation (onBlur)
 * - Accessible error messages
 * - Loading state
 * - Pre-fill support for edit mode
 */
export function ClientForm({
  form: externalForm,
  defaultValues,
  onSubmit,
  isSubmitting = false,
  mode = 'create',
}: ClientFormProps) {
  // Create internal form if no external form provided
  const internalForm = useForm<ClientFormData>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: defaultValues || {
      name: '',
      email: '',
      phone: '',
      company: '',
      address: '',
      taxId: '',
      notes: '',
    },
    mode: 'onBlur', // Real-time validation on blur
  })

  const form = externalForm || internalForm
  const { control, handleSubmit, formState: { errors }, reset } = form

  // Reset form when defaultValues change (for edit mode)
  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues)
    }
  }, [defaultValues, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Name - Required */}
      <div className="space-y-2">
        <Label htmlFor="name">
          Name <span className="text-destructive">*</span>
        </Label>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <>
              <Input
                {...field}
                id="name"
                placeholder="John Doe"
                className={errors.name ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <>
              <Input
                {...field}
                id="email"
                type="email"
                placeholder="john@example.com"
                className={errors.email ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <>
              <Input
                {...field}
                id="phone"
                placeholder="+1 (555) 123-4567"
                className={errors.phone ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Company */}
      <div className="space-y-2">
        <Label htmlFor="company">Company</Label>
        <Controller
          name="company"
          control={control}
          render={({ field }) => (
            <>
              <Input
                {...field}
                id="company"
                placeholder="Acme Inc."
                className={errors.company ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.company && (
                <p className="text-sm text-destructive">{errors.company.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Controller
          name="address"
          control={control}
          render={({ field }) => (
            <>
              <Textarea
                {...field}
                id="address"
                placeholder="123 Main St, City, State 12345"
                rows={2}
                className={errors.address ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.address && (
                <p className="text-sm text-destructive">{errors.address.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Tax ID */}
      <div className="space-y-2">
        <Label htmlFor="taxId">Tax ID</Label>
        <Controller
          name="taxId"
          control={control}
          render={({ field }) => (
            <>
              <Input
                {...field}
                id="taxId"
                placeholder="XX-XXXXXXX"
                className={errors.taxId ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.taxId && (
                <p className="text-sm text-destructive">{errors.taxId.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Controller
          name="notes"
          control={control}
          render={({ field }) => (
            <>
              <Textarea
                {...field}
                id="notes"
                placeholder="Additional notes about this client..."
                rows={3}
                className={errors.notes ? 'border-destructive' : ''}
                disabled={isSubmitting}
              />
              {errors.notes && (
                <p className="text-sm text-destructive">{errors.notes.message}</p>
              )}
            </>
          )}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Client' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}
