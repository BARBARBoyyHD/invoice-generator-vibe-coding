'use client'

import { useFieldArray, useFormContext, Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { InvoiceFormData, InvoiceItem } from '@/lib/validations/invoice'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { formatCurrency } from '@/lib/utils/format'

/**
 * Invoice Items Array Component
 * 
 * Manages dynamic list of line items in the invoice.
 * Supports add, remove, and edit operations.
 */
export function InvoiceItemsArray() {
  const { control, watch } = useFormContext<InvoiceFormData>()
  
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  })

  const items = watch('items')

  const handleAddItem = () => {
    append({
      description: '',
      quantity: 1,
      rate: 0,
    })
  }

  const handleRemoveItem = (index: number) => {
    if (fields.length > 1) {
      remove(index)
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
        <div className="col-span-6">Description</div>
        <div className="col-span-2">Qty</div>
        <div className="col-span-2">Rate</div>
        <div className="col-span-1">Total</div>
        <div className="col-span-1"></div>
      </div>

      {/* Items */}
      {fields.map((field, index) => (
        <Card key={field.id} className="relative">
          <CardContent className="pt-4">
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Description */}
              <div className="col-span-6 space-y-2">
                <Label>Description</Label>
                <Controller
                  name={`items.${index}.description`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <Input
                        {...field}
                        placeholder="Item description"
                        className={fieldState.error ? 'border-destructive' : ''}
                      />
                      {fieldState.error && (
                        <p className="text-xs text-destructive mt-1">{fieldState.error.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Quantity */}
              <div className="col-span-2 space-y-2">
                <Label>Qty</Label>
                <Controller
                  name={`items.${index}.quantity`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <Input
                        {...field}
                        type="number"
                        min="1"
                        step="1"
                        onChange={(e) => {
                          const value = parseFloat(e.target.value)
                          field.onChange(isNaN(value) ? 1 : value)
                        }}
                        onBlur={() => {
                          // Ensure minimum value of 1 on blur
                          if (!field.value || field.value < 1) {
                            field.onChange(1)
                          }
                        }}
                        className={fieldState.error ? 'border-destructive' : ''}
                      />
                      {fieldState.error && (
                        <p className="text-xs text-destructive mt-1">{fieldState.error.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Rate */}
              <div className="col-span-2 space-y-2">
                <Label>Rate</Label>
                <Controller
                  name={`items.${index}.rate`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <Input
                        {...field}
                        type="number"
                        min="0"
                        step="0.01"
                        onChange={(e) => {
                          const value = parseFloat(e.target.value)
                          field.onChange(isNaN(value) ? 0 : value)
                        }}
                        onBlur={() => {
                          // Ensure minimum value of 0 on blur
                          if (!field.value || field.value < 0) {
                            field.onChange(0)
                          }
                        }}
                        className={fieldState.error ? 'border-destructive' : ''}
                      />
                      {fieldState.error && (
                        <p className="text-xs text-destructive mt-1">{fieldState.error.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Line Total */}
              <div className="col-span-1">
                <div className="text-right font-medium">
                  {formatCurrency((items[index]?.quantity || 0) * (items[index]?.rate || 0))}
                </div>
              </div>

              {/* Remove Button */}
              <div className="col-span-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveItem(index)}
                  disabled={fields.length <= 1}
                  className="h-10 w-10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Add Item Button */}
      <Button
        type="button"
        variant="outline"
        onClick={handleAddItem}
        className="w-full"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Line Item
      </Button>
    </div>
  )
}
