'use client'

import { useEffect, useState } from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/custom-select'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/custom-dialog'
import { useClientStore } from '@/stores/client-store'
import type { Client } from '@/lib/validations/client'
import { InvoiceFormData, PaymentType, InvoiceStatus } from '@/lib/validations/invoice'
import { InvoiceNumberDisplay } from '@/components/invoices/shared/invoice-number-display'
import { Plus, User } from 'lucide-react'

const PAYMENT_TYPES: { value: PaymentType; label: string; description: string }[] = [
  { value: 'full', label: 'Full Payment', description: 'Entire amount due on this invoice' },
  { value: 'dp', label: 'Down Payment (DP)', description: 'Down payment before work begins' },
  { value: 'milestone', label: 'Milestone Payment', description: 'Multiple payments at project milestones' },
]

const STATUS_OPTIONS: { value: InvoiceStatus; label: string; description: string }[] = [
  { value: 'draft', label: 'Draft', description: 'Not yet sent to client' },
  { value: 'pending', label: 'Pending', description: 'Sent to client, awaiting payment' },
  { value: 'paid', label: 'Paid', description: 'Payment received' },
  { value: 'overdue', label: 'Overdue', description: 'Payment past due date' },
]

/**
 * Invoice Details Step Component
 * 
 * Step 1 of the invoice creation wizard.
 * Handles: invoice dates, client selection, payment terms, notes
 */
export function InvoiceDetailsStep() {
  const { control, formState: { errors }, watch, setValue: methodsSetValue } = useFormContext<InvoiceFormData>()
  const { clients, fetchClients, addClient, selectedClient, selectClient } = useClientStore()
  const [isAddClientOpen, setIsAddClientOpen] = useState(false)
  const [isLoadingClients, setIsLoadingClients] = useState(false)
  
  // Form values
  const invoiceDate = watch('invoiceDate')
  const dueDate = watch('dueDate')
  const clientId = watch('client.id')

  // Load clients on mount
  useEffect(() => {
    const loadClients = async () => {
      setIsLoadingClients(true)
      await fetchClients()
      setIsLoadingClients(false)
    }
    loadClients()
  }, [fetchClients])

  // Handle client selection
  const handleClientSelect = (clientValue: string) => {
    const client = clients.find(c => c.id === clientValue)
    if (client) {
      // Update store
      selectClient(client)
      // Update form field
      methodsSetValue('client.id', client.id)
      methodsSetValue('client.name', client.name)
      methodsSetValue('client.email', client.email || '')
      methodsSetValue('client.address', client.address || '')
      methodsSetValue('client.phone', client.phone || '')
    }
  }

  // Handle adding new client
  const handleAddClient = async () => {
    const nameEl = document.getElementById('add-client-name') as HTMLInputElement
    const emailEl = document.getElementById('add-client-email') as HTMLInputElement
    const addressEl = document.getElementById('add-client-address') as HTMLTextAreaElement
    const phoneEl = document.getElementById('add-client-phone') as HTMLInputElement

    const newClient = {
      name: nameEl?.value || '',
      email: emailEl?.value || '',
      address: addressEl?.value || '',
      phone: phoneEl?.value || '',
    }

    if (!newClient.name) {
      toast.error('Client name is required')
      return
    }

    const created = await addClient(newClient)
    if (created) {
      selectClient(created)
      setIsAddClientOpen(false)
      // Clear form
      if (nameEl) nameEl.value = ''
      if (emailEl) emailEl.value = ''
      if (addressEl) addressEl.value = ''
      if (phoneEl) phoneEl.value = ''
    }
  }

  // Generate next invoice number (for display only)
  const nextInvoiceNumber = `INV-${new Date().getFullYear()}-XXX`

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Invoice Details</h2>
        <div className="text-sm text-muted-foreground">
          <span className="text-xs mr-2">Next invoice number:</span>
          <InvoiceNumberDisplay invoiceNumber={nextInvoiceNumber} />
        </div>
      </div>

      {/* Invoice Number (read-only preview) */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <Label>Invoice Number</Label>
            <div className="text-sm text-muted-foreground">
              Invoice number will be auto-generated when you save
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoiceDate">Invoice Date</Label>
          <Controller
            name="invoiceDate"
            control={control}
            defaultValue={new Date().toISOString().split('T')[0]}
            render={({ field }) => (
              <Input
                {...field}
                id="invoiceDate"
                type="date"
                disabled
                className="bg-muted opacity-50"
                title="Invoice date is set to today (created_at)"
              />
            )}
          />
          <p className="text-xs text-muted-foreground">Uses creation date</p>
          {errors.invoiceDate && (
            <p className="text-sm text-destructive">{errors.invoiceDate.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate">Due Date *</Label>
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="dueDate"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className={errors.dueDate ? 'border-destructive' : ''}
              />
            )}
          />
          {errors.dueDate && (
            <p className="text-sm text-destructive">{errors.dueDate.message}</p>
          )}
        </div>
      </div>

      {/* Client Selection */}
      <div className="space-y-2">
        <Label>Client *</Label>
        <div className="flex gap-2">
          <Controller
            name="client.id"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={handleClientSelect}
              >
                <SelectTrigger className={errors.client?.id ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Select a client" />
                </SelectTrigger>
                <SelectContent>
                  {isLoadingClients ? (
                    <SelectItem value="loading" disabled>Loading clients...</SelectItem>
                  ) : clients.length === 0 ? (
                    <SelectItem value="none" disabled>No clients available</SelectItem>
                  ) : (
                    clients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.name} {client.email && `(${client.email})`}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            )}
          />
          
          {/* Add New Client Dialog */}
          <Dialog open={isAddClientOpen} onOpenChange={setIsAddClientOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" type="button">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Client</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="add-client-name">Name *</Label>
                  <Input id="add-client-name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-client-email">Email</Label>
                  <Input id="add-client-email" name="email" type="email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-client-address">Address</Label>
                  <Textarea id="add-client-address" name="address" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-client-phone">Phone</Label>
                  <Input id="add-client-phone" name="phone" />
                </div>
                <Button type="button" onClick={handleAddClient} className="w-full">Add Client</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {errors.client?.id && (
          <p className="text-sm text-destructive">{errors.client.id.message}</p>
        )}
        
        {/* Selected Client Info */}
        {selectedClient && (
          <Card className="mt-2">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium">{selectedClient.name}</p>
                  {selectedClient.email && (
                    <p className="text-sm text-muted-foreground">{selectedClient.email}</p>
                  )}
                  {selectedClient.address && (
                    <p className="text-sm text-muted-foreground">{selectedClient.address}</p>
                  )}
                  {selectedClient.phone && (
                    <p className="text-sm text-muted-foreground">{selectedClient.phone}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Controller
          name="notes"
          control={control}
          render={({ field }) => (
            <Textarea
              {...field}
              id="notes"
              placeholder="Additional notes or instructions"
              rows={3}
            />
          )}
        />
      </div>

      {/* Payment Type */}
      <div className="space-y-2">
        <Label htmlFor="paymentType">Payment Type</Label>
        <Controller
          name="paymentType"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select payment type" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex flex-col">
                      <span className="font-medium">{type.label}</span>
                      <span className="text-xs text-muted-foreground">{type.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        <p className="text-xs text-muted-foreground">
          Specify whether this invoice requires full payment, partial payment, or a deposit
        </p>
      </div>

      {/* Invoice Status */}
      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex flex-col">
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        <p className="text-xs text-muted-foreground">
          Set the invoice status to track payment progress
        </p>
      </div>
    </div>
  )
}
