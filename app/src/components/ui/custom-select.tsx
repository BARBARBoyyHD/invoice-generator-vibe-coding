'use client'

import * as React from 'react'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Custom Select Component
 * 
 * A lightweight select implementation without Radix UI Slot/asChild
 * to avoid the "Maximum update depth exceeded" ref composition issue.
 */

// Select Context
interface SelectContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  value: string
  setValue: (value: string) => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

const SelectContext = React.createContext<SelectContextValue | undefined>(undefined)

function useSelect() {
  const context = React.useContext(SelectContext)
  if (!context) {
    throw new Error('Select components must be used within a Select')
  }
  return context
}

interface SelectProps {
  children: React.ReactNode
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Select({ 
  children, 
  defaultValue,
  value: controlledValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue ?? '')
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen ?? false)
  
  const value = controlledValue ?? uncontrolledValue
  const setValue = onValueChange ?? setUncontrolledValue
  const open = controlledOpen ?? uncontrolledOpen
  const setOpen = onOpenChange ?? setUncontrolledOpen
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  return (
    <SelectContext.Provider value={{ open, setOpen, value, setValue, triggerRef }}>
      {children}
    </SelectContext.Provider>
  )
}

// Select Trigger
interface SelectTriggerProps {
  children: React.ReactNode
  className?: string
}

export function SelectTrigger({ children, className }: SelectTriggerProps) {
  const { open, setOpen, value, setValue, triggerRef } = useSelect()
  const [placeholder, setPlaceholder] = React.useState<string>('')

  // Find placeholder from SelectValue
  React.useEffect(() => {
    if (triggerRef.current) {
      const valueEl = triggerRef.current.querySelector('[data-select-value]')
      if (valueEl) {
        setPlaceholder(valueEl.getAttribute('data-placeholder') || '')
      }
    }
  }, [])

  const handleClick = () => {
    setOpen(!open)
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      className={cn(
        'flex h-9 w-full items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm',
        'border-input data-[placeholder]:text-muted-foreground',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
        className
      )}
      aria-haspopup="listbox"
      aria-expanded={open}
      onClick={handleClick}
    >
      <span className="flex items-center gap-2 truncate">
        {children}
      </span>
      <ChevronDownIcon className="h-4 w-4 opacity-50" />
    </button>
  )
}

// Select Value
interface SelectValueProps {
  placeholder?: string
  className?: string
}

export function SelectValue({ placeholder, className }: SelectValueProps) {
  const { value } = useSelect()
  
  return (
    <span
      data-select-value
      data-placeholder={placeholder}
      className={cn('truncate', !value && 'text-muted-foreground', className)}
    >
      {value || placeholder}
    </span>
  )
}

// Select Content
interface SelectContentProps {
  children: React.ReactNode
  className?: string
  position?: 'item-aligned' | 'popper'
  align?: 'start' | 'center' | 'end'
}

export function SelectContent({ 
  children, 
  className,
  position = 'item-aligned',
  align = 'center',
}: SelectContentProps) {
  const { open, setOpen, triggerRef } = useSelect()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [contentPosition, setContentPosition] = React.useState<{ top: number; left: number; width: number } | null>(null)

  // Close on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (triggerRef.current && !triggerRef.current.contains(event.target as Node) &&
          contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open, setOpen, triggerRef])

  // Close on escape key
  React.useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [open, setOpen])

  // Calculate position when opened
  React.useEffect(() => {
    if (open && triggerRef.current && contentRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()

      const top = rect.bottom + window.scrollY + 4
      let left = rect.left + window.scrollX

      if (align === 'center') {
        left += (rect.width / 2) - (contentRef.current.offsetWidth / 2)
      } else if (align === 'end') {
        left += rect.width - contentRef.current.offsetWidth
      }

      setContentPosition({ top, left, width: rect.width })
    }
  }, [open, align, triggerRef])

  if (!open) return null

  return (
    <div
      ref={contentRef}
      className={cn(
        'relative z-50 max-h-60 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md',
        'animate-in fade-in-0 zoom-in-95',
        className
      )}
      style={{
        position: 'absolute',
        top: contentPosition?.top,
        left: contentPosition?.left,
        width: contentPosition?.width,
      }}
      role="listbox"
    >
      <div className="p-1 overflow-y-auto">
        {children}
      </div>
    </div>
  )
}

// Select Item
interface SelectItemProps {
  children: React.ReactNode
  value: string
  disabled?: boolean
  className?: string
}

export function SelectItem({ children, value, disabled, className }: SelectItemProps) {
  const { value: selectedValue, setValue, setOpen } = useSelect()
  const isSelected = selectedValue === value

  const handleClick = () => {
    if (disabled) return
    setValue(value)
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-none',
        'hover:bg-accent hover:text-accent-foreground',
        'focus:bg-accent focus:text-accent-foreground',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        isSelected && 'bg-accent/50',
        className
      )}
      role="option"
      aria-selected={isSelected}
      onClick={handleClick}
    >
      <span className="absolute right-2 flex size-3.5 items-center justify-center">
        {isSelected && (
          <CheckIcon className="h-4 w-4" />
        )}
      </span>
      {children}
    </div>
  )
}

// Select Group
export function SelectGroup({ children }: { children: React.ReactNode }) {
  return (
    <div role="group">
      {children}
    </div>
  )
}

// Select Label
export function SelectLabel({ 
  children, 
  className 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div
      className={cn('px-2 py-1.5 text-xs text-muted-foreground font-medium', className)}
    >
      {children}
    </div>
  )
}

// Select Separator
export function SelectSeparator({ className }: { className?: string }) {
  return (
    <div
      className={cn('bg-border -mx-1 my-1 h-px', className)}
    />
  )
}

// Select ScrollUpButton (no-op for custom implementation)
export function SelectScrollUpButton({ className }: { className?: string }) {
  return null
}

// Select ScrollDownButton (no-op for custom implementation)
export function SelectScrollDownButton({ className }: { className?: string }) {
  return null
}
