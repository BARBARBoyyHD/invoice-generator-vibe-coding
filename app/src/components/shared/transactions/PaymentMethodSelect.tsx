"use client"

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getPaymentMethodOptions } from "@/lib/validations/transaction"

interface PaymentMethodSelectProps {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

/**
 * PaymentMethodSelect Component
 * 
 * Reusable dropdown for selecting payment methods.
 * Uses shadcn/ui Select component with predefined payment methods.
 * 
 * @example
 * ```tsx
 * <PaymentMethodSelect
 *   value={paymentMethod}
 *   onChange={setPaymentMethod}
 *   placeholder="Select payment method"
 * />
 * ```
 */
export function PaymentMethodSelect({
  value,
  onChange,
  placeholder = "Select payment method",
  disabled = false,
  className,
}: PaymentMethodSelectProps) {
  const options = getPaymentMethodOptions()

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
