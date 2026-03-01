'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Custom Dropdown Menu Component
 * 
 * A lightweight dropdown menu implementation without Radix UI Slot/asChild
 * to avoid the "Maximum update depth exceeded" ref composition issue.
 */

// Dropdown Menu Context
interface DropdownMenuContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const DropdownMenuContext = React.createContext<DropdownMenuContextValue | undefined>(undefined)

function useDropdownMenu() {
  const context = React.useContext(DropdownMenuContext)
  if (!context) {
    throw new Error('Dropdown menu components must be used within a DropdownMenu')
  }
  return context
}

interface DropdownMenuProps {
  children: React.ReactNode
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function DropdownMenu({ children, defaultOpen, open: controlledOpen, onOpenChange }: DropdownMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen ?? false)
  
  const open = controlledOpen ?? uncontrolledOpen
  const setOpen = onOpenChange ?? setUncontrolledOpen

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      {children}
    </DropdownMenuContext.Provider>
  )
}

// Dropdown Menu Trigger
interface DropdownMenuTriggerProps {
  children: React.ReactNode
  asChild?: boolean
}

export function DropdownMenuTrigger({ children, asChild }: DropdownMenuTriggerProps) {
  const { open, setOpen } = useDropdownMenu()
  const [triggerRect, setTriggerRect] = React.useState<DOMRect | null>(null)
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setTriggerRect(rect)
    setOpen(!open)
  }

  // Store trigger ref for positioning
  const triggerRef = React.useRef<HTMLElement>(null)
  
  const wrappedChildren = asChild && React.isValidElement(children) 
    ? React.cloneElement(children as React.ReactElement<any>, {
        onClick: handleClick,
        'aria-expanded': open,
        'aria-haspopup': 'menu' as const,
        ref: (el: HTMLElement) => {
          triggerRef.current = el
          // Handle ref if child already has one
          const childRef = (children as any).ref
          if (childRef) {
            if (typeof childRef === 'function') childRef(el)
            else if (typeof childRef === 'object') childRef.current = el
          }
        },
      })
    : React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<any>, {
        onClick: handleClick,
        'aria-expanded': open,
        'aria-haspopup': 'menu' as const,
      })
    : children

  return <>{wrappedChildren}</>
}

// Dropdown Menu Content
interface DropdownMenuContentProps {
  children: React.ReactNode
  className?: string
  align?: 'start' | 'end'
  sideOffset?: number
}

export function DropdownMenuContent({ 
  children, 
  className, 
  align = 'end',
  sideOffset = 4 
}: DropdownMenuContentProps) {
  const { open, setOpen } = useDropdownMenu()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState<{ top: number; right?: number; left?: number } | null>(null)

  // Close on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open, setOpen])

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
    if (open && contentRef.current) {
      const trigger = contentRef.current.previousElementSibling?.querySelector('[aria-haspopup="menu"]')
      if (trigger) {
        const rect = trigger.getBoundingClientRect()
        const contentRect = contentRef.current.getBoundingClientRect()
        
        const top = rect.bottom + sideOffset
        const right = align === 'end' 
          ? window.innerWidth - rect.right 
          : undefined
        const left = align === 'start'
          ? rect.left
          : undefined

        setPosition({ top, right, left })
      }
    }
  }, [open, align, sideOffset])

  if (!open) return null

  return (
    <div
      ref={contentRef}
      className={cn(
        'z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
        'animate-in fade-in-0 zoom-in-95',
        className
      )}
      style={{
        position: 'fixed',
        top: position?.top,
        right: position?.right,
        left: position?.left,
      }}
      role="menu"
      aria-orientation="vertical"
    >
      {children}
    </div>
  )
}

// Dropdown Menu Item
interface DropdownMenuItemProps {
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
  disabled?: boolean
}

export function DropdownMenuItem({ 
  children, 
  className, 
  onClick,
  disabled 
}: DropdownMenuItemProps) {
  const { setOpen } = useDropdownMenu()

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) return
    onClick?.(e)
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none',
        'hover:bg-accent hover:text-accent-foreground',
        'focus:bg-accent focus:text-accent-foreground',
        disabled && 'pointer-events-none opacity-50',
        className
      )}
      role="menuitem"
      onClick={handleClick}
    >
      {children}
    </div>
  )
}

// Dropdown Menu Separator
export function DropdownMenuSeparator({ className }: { className?: string }) {
  return (
    <div
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      role="separator"
    />
  )
}

// Dropdown Menu Label
export function DropdownMenuLabel({ 
  children, 
  className 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div
      className={cn('px-2 py-1.5 text-sm font-medium', className)}
      role="menuitem"
    >
      {children}
    </div>
  )
}

// Dropdown Menu Group
export function DropdownMenuGroup({ children }: { children: React.ReactNode }) {
  return (
    <div role="group">
      {children}
    </div>
  )
}

// Dropdown Menu Checkbox Item
interface DropdownMenuCheckboxItemProps {
  children: React.ReactNode
  checked: boolean
  onCheckedChange?: (checked: boolean) => void
  className?: string
}

export function DropdownMenuCheckboxItem({
  children,
  checked,
  onCheckedChange,
  className,
}: DropdownMenuCheckboxItemProps) {
  const { setOpen } = useDropdownMenu()

  const handleClick = () => {
    onCheckedChange?.(!checked)
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none',
        'hover:bg-accent hover:text-accent-foreground',
        'focus:bg-accent focus:text-accent-foreground',
        className
      )}
      role="menuitemcheckbox"
      onClick={handleClick}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
      {children}
    </div>
  )
}

// Dropdown Menu Radio Group
interface DropdownMenuRadioGroupProps {
  children: React.ReactNode
  value: string
  onValueChange?: (value: string) => void
}

export function DropdownMenuRadioGroup({
  children,
  value,
  onValueChange,
}: DropdownMenuRadioGroupProps) {
  return (
    <div role="radiogroup">
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === DropdownMenuRadioItem) {
          const childProps = child.props as any
          return React.cloneElement(
            child as React.ReactElement<any>,
            {
              checked: value === childProps.value,
              onChange: () => onValueChange?.(childProps.value),
            } as any
          )
        }
        return child
      })}
    </div>
  )
}

// Dropdown Menu Radio Item
interface DropdownMenuRadioItemProps {
  children: React.ReactNode
  value: string
  checked?: boolean
  onChange?: () => void
  className?: string
}

export function DropdownMenuRadioItem({
  children,
  checked,
  onChange,
  className,
}: DropdownMenuRadioItemProps) {
  const { setOpen } = useDropdownMenu()

  const handleClick = () => {
    onChange?.()
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none',
        'hover:bg-accent hover:text-accent-foreground',
        'focus:bg-accent focus:text-accent-foreground',
        className
      )}
      role="menuitemradio"
      onClick={handleClick}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-2"
          >
            <circle cx="12" cy="12" r="10" />
          </svg>
        )}
      </span>
      {children}
    </div>
  )
}

// Dropdown Menu Sub
interface DropdownMenuSubProps {
  children: React.ReactNode
}

export function DropdownMenuSub({ children }: DropdownMenuSubProps) {
  const [open, setOpen] = React.useState(false)
  
  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      {children}
    </DropdownMenuContext.Provider>
  )
}

// Dropdown Menu Sub Trigger
export function DropdownMenuSubTrigger({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open, setOpen } = useDropdownMenu()

  return (
    <div
      className={cn(
        'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none',
        'hover:bg-accent hover:text-accent-foreground',
        'focus:bg-accent focus:text-accent-foreground',
        className
      )}
      role="menuitem"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-auto size-4"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </div>
  )
}

// Dropdown Menu Sub Content
export function DropdownMenuSubContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open } = useDropdownMenu()

  if (!open) return null

  return (
    <div
      className={cn(
        'z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg',
        className
      )}
      style={{
        position: 'absolute',
        left: '100%',
        top: 0,
      }}
      role="menu"
    >
      {children}
    </div>
  )
}

// Dropdown Menu Shortcut
export function DropdownMenuShortcut({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn('ml-auto text-xs tracking-widest text-muted-foreground', className)}
    >
      {children}
    </span>
  )
}
