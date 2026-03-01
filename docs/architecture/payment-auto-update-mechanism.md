# Payment Auto-Update Mechanism
## How Invoice Status Automatically Changes to "Paid"

---

## 🎯 Overview

When you record a payment that equals or exceeds the remaining balance, the invoice **automatically** shows as "Fully Paid". This document explains the complete flow from database to UI.

---

## ✨ The Magic Moment

**Scenario:** You have an invoice with:
- Total: $2,000
- Amount Paid: $0
- Balance Due: $2,000

You record a payment of **$2,000**...

**BOOM!** 🎉 The invoice instantly shows:
- ✅ Status: **Paid**
- ✅ Badge: **Fully Paid**
- ✅ Balance Due: **$0.00**

---

## 📊 Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     PAYMENT AUTO-UPDATE FLOW                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  1. User Records Payment                                                 │
│     └─> Click "Record Payment" button                                   │
│     └─> Fill payment form (amount, method, date)                        │
│     └─> Click "Save"                                                    │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  2. Frontend (TransactionList Component)                                 │
│     └─> Calls useTransactionStore.createTransaction()                   │
│     └─> Passes payment data                                             │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  3. Zustand Store (transaction-store.ts)                                 │
│     └─> Calls createTransactionAction()                                 │
│     └─> Server Action executes                                          │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  4. Server Action (actions/transactions.ts)                              │
│     └─> Inserts transaction into database                               │
│     └─> Calls updateInvoicePaymentStatus()                              │
│     └─> Calculates total paid from all transactions                     │
│     └─> Updates invoice.amount_paid                                     │
│     └─> Updates invoice.balance_due                                     │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  5. Database Trigger (calculate_invoice_totals)                          │
│     └─> Fires BEFORE UPDATE on invoices table                           │
│     └─> Checks: IF balance_due <= 0                                     │
│     └─> THEN: status = 'paid', paid_at = NOW()                          │
│     └─> Checks: IF due_date < TODAY AND balance_due > 0                 │
│     └─> THEN: status = 'overdue'                                        │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  6. Zustand Store Refresh                                                │
│     └─> Calls fetchByInvoiceId()                                        │
│     └─> Calls fetchSummary()                                            │
│     └─> Updates store with fresh data from database                     │
│                                                                          │
│                     ↓                                                    │
│                                                                          │
│  7. UI Auto-Update                                                       │
│     └─> Component re-renders with new data                              │
│     └─> Shows "Fully Paid" badge                                        │
│     └─> Shows $0.00 remaining balance                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🔧 Technical Implementation

### **1. Database Trigger (The Real Magic)**

**Location:** Supabase Database  
**File:** `docs/setup/supabase-erd-guide.md` (SQL setup script)

```sql
CREATE OR REPLACE FUNCTION calculate_invoice_totals()
RETURNS TRIGGER AS $$
BEGIN
  -- Calculate subtotal from items
  NEW.subtotal = COALESCE(
    (SELECT SUM((item->>'price')::DECIMAL * (item->>'quantity')::DECIMAL)
     FROM jsonb_array_elements(NEW.items) AS item),
    0
  );

  -- Calculate tax
  NEW.tax_amount = NEW.subtotal * (NEW.tax_rate / 100);
  NEW.total = NEW.subtotal + NEW.tax_amount;

  -- Calculate balance
  NEW.balance_due = NEW.total - NEW.amount_paid;

  -- 🎯 AUTO-UPDATE STATUS
  IF NEW.balance_due <= 0 THEN
    NEW.status := 'paid';
    NEW.paid_at := NOW();
  ELSIF NEW.due_date < CURRENT_DATE AND NEW.balance_due > 0 THEN
    NEW.status := 'overdue';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to invoices table
CREATE TRIGGER calculate_invoice_totals_before_save
  BEFORE INSERT OR UPDATE ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION calculate_invoice_totals();
```

**What This Does:**
- ✅ Runs automatically on every INSERT or UPDATE to `invoices` table
- ✅ Calculates `subtotal`, `tax_amount`, `total`, and `balance_due`
- ✅ **Auto-updates `status` to 'paid' when `balance_due <= 0`**
- ✅ **Auto-updates `status` to 'overdue' when past due date**
- ✅ Sets `paid_at` timestamp when fully paid

---

### **2. Server Action - Record Payment**

**File:** `app/src/actions/transactions.ts`

```typescript
/**
 * Create Transaction Action
 *
 * Records a payment and updates invoice status.
 */
export async function createTransactionAction(
  data: CreateTransactionInput
): Promise<ApiResponse> {
  const user = await requireAuth()
  const supabase = await createClient()

  // 1. Insert transaction record
  const { data: transaction, error } = await supabase
    .from('transactions')
    .insert({
      invoice_id: data.invoice_id,
      user_id: user.id,
      amount: data.amount,
      payment_method: data.payment_method,
      payment_date: data.payment_date,
      reference_number: data.reference_number,
      notes: data.notes,
    })
    .select()
    .single()

  if (error) {
    return {
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: 'Failed to create transaction',
        details: error.message,
      },
    }
  }

  // 2. 🎯 Update invoice amount_paid (triggers DB trigger)
  await updateInvoicePaymentStatus(supabase, data.invoice_id)

  return {
    success: true,
    data: transaction,
  }
}

/**
 * Helper: Update Invoice Payment Status
 *
 * Calculates total paid and updates invoice.
 * Database trigger automatically updates status.
 */
async function updateInvoicePaymentStatus(
  supabase: SupabaseClient,
  invoiceId: string
) {
  // Get all transactions for this invoice
  const { data: transactions } = await supabase
    .from('transactions')
    .select('amount')
    .eq('invoice_id', invoiceId)

  const totalPaid = transactions?.reduce((sum, t) => sum + t.amount, 0) || 0

  // Get invoice total
  const { data: invoice } = await supabase
    .from('invoices')
    .select('total')
    .eq('id', invoiceId)
    .single()

  const balanceDue = (invoice as any).total - totalPaid

  // 🎯 Update invoice with new payment info
  // Database trigger will auto-update status!
  await supabase
    .from('invoices')
    .update({
      amount_paid: totalPaid,
      balance_due: balanceDue,
    })
    .eq('id', invoiceId)
}
```

**Key Points:**
- ✅ Inserts transaction into database
- ✅ Calculates total paid from ALL transactions
- ✅ Updates `amount_paid` and `balance_due`
- ✅ **Database trigger automatically updates `status`**

---

### **3. Zustand Store - State Management**

**File:** `app/src/stores/transaction-store.ts`

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TransactionState {
  // Data state
  transactions: TransactionData[]
  summary: {
    totalPaid: number
    transactionCount: number
    lastPaymentDate?: string
  } | null
  
  // UI state
  isLoading: boolean
  error: string | null

  // Actions
  fetchByInvoiceId: (invoiceId: string) => Promise<void>
  fetchSummary: (invoiceId: string) => Promise<void>
  createTransaction: (data: CreateTransactionInput) => Promise<boolean>
  deleteTransaction: (id: string) => Promise<void>
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      // Initial state
      transactions: [],
      summary: null,
      isLoading: false,
      error: null,

      // Fetch transactions for an invoice
      fetchByInvoiceId: async (invoiceId: string) => {
        set({ isLoading: true, error: null })

        try {
          const result = await getTransactionsAction({ invoice_id: invoiceId })

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to fetch transactions')
          }

          // 🎯 UPDATE STORE with fresh data from server
          set({
            transactions: result.data || [],
            totalTransactions: result.meta?.total || 0,
            isLoading: false,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch transactions'
          set({ error: errorMessage, isLoading: false })
        }
      },

      // Fetch transaction summary
      fetchSummary: async (invoiceId: string) => {
        try {
          const result = await getTransactionSummaryAction(invoiceId)

          if (result.success && result.data) {
            // 🎯 UPDATE STORE with latest summary
            set({ summary: result.data })
          }
        } catch (error) {
          console.error('Failed to fetch transaction summary:', error)
        }
      },

      // Create new transaction
      createTransaction: async (data: CreateTransactionInput) => {
        try {
          const result = await createTransactionAction(data)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to create transaction')
          }

          // 🎯 REFRESH: Fetch latest data after mutation
          if (data.invoice_id) {
            await get().fetchByInvoiceId(data.invoice_id)
            await get().fetchSummary(data.invoice_id)
          }

          return true
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create transaction'
          set({ error: errorMessage })
          return false
        }
      },

      // Delete transaction
      deleteTransaction: async (id: string) => {
        try {
          const result = await deleteTransactionAction(id)

          if (!result.success) {
            throw new Error(result.error?.message || 'Failed to delete transaction')
          }

          // Get the transaction to find invoice_id before removing
          const transaction = get().transactions.find(t => t.id === id)
          const invoiceId = transaction?.invoice_id

          // Remove from store
          set((state) => ({
            transactions: state.transactions.filter((t) => t.id !== id),
            totalTransactions: state.totalTransactions - 1,
          }))

          // 🎯 REFRESH summary after delete
          if (invoiceId) {
            await get().fetchSummary(invoiceId)
          }
        } catch (error) {
          console.error('Failed to delete transaction:', error)
          throw error
        }
      },
    }),
    {
      name: 'transaction-storage',
      // 🎯 Persist cache in localStorage for faster loads
      partialize: (state) => ({
        transactions: state.transactions,
        summary: state.summary,
      }),
    }
  )
)
```

**Zustand Pattern:**
```typescript
// 1. STORE holds state
const useStore = create((set) => ({
  data: [],
  fetchData: async () => {
    const result = await api.getData()
    set({ data: result }) // Update state
  },
}))

// 2. COMPONENT subscribes to state
function Component() {
  const { data, fetchData } = useStore()
  
  useEffect(() => {
    fetchData() // Fetch on mount
  }, [])
  
  return <div>{data.map(...)}</div>
}

// 3. MUTATION refreshes state
async function handleCreate() {
  await api.create(data)
  await fetchData() // 🎯 Manual refresh after mutation
}
```

**Key Points:**
- ✅ Store is a **cache** of server data
- ✅ **Manual refresh** after every mutation (`fetch()` after `create/update/delete`)
- ✅ **Persist middleware** caches in localStorage
- ✅ Components **subscribe** to store changes

---

### **4. UI Component - Auto Refresh**

**File:** `app/src/components/shared/transactions/TransactionList.tsx`

```typescript
"use client"

import * as React from "react"
import { useTransactionStore } from "@/stores/transaction-store"

export function TransactionList({
  invoiceId,
  invoiceTotal = 0,
}: TransactionListProps) {
  const {
    transactions,
    summary,
    isLoading,
    fetchByInvoiceId,
    fetchSummary,
    deleteTransaction,
  } = useTransactionStore()

  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterMethod, setFilterMethod] = React.useState("all")

  // 🎯 AUTO-FETCH on mount/invoiceId change
  React.useEffect(() => {
    if (invoiceId) {
      fetchByInvoiceId(invoiceId)
      fetchSummary(invoiceId)
    }
  }, [invoiceId])

  // Filter transactions based on search and method filter
  const filteredTransactions = React.useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        !searchQuery ||
        t.reference_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.notes?.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesMethod =
        filterMethod === "all" || t.payment_method === filterMethod

      return matchesSearch && matchesMethod
    })
  }, [transactions, searchQuery, filterMethod])

  // 🎯 Calculate remaining balance
  const totalPaid = summary?.totalPaid || 0
  const remainingBalance = invoiceTotal - totalPaid
  const isFullyPaid = remainingBalance <= 0

  // Handle delete
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    )
    if (!confirmed) return

    try {
      await deleteTransaction(id)
      toast.success("Transaction deleted")
      // 🎯 State auto-updates because store refreshed
    } catch (error) {
      toast.error("Failed to delete transaction")
    }
  }

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardTitle>Total Paid</CardTitle>
          <div className="text-2xl font-bold">${totalPaid.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            {summary?.transactionCount || 0} transaction(s)
          </p>
        </Card>
        <Card>
          <CardTitle>Invoice Total</CardTitle>
          <div className="text-2xl font-bold">${invoiceTotal.toFixed(2)}</div>
        </Card>
        <Card>
          <CardTitle>
            {isFullyPaid ? "Fully Paid" : "Remaining Balance"}
          </CardTitle>
          <div className={`text-2xl font-bold ${
            isFullyPaid ? "text-green-600" : "text-amber-600"
          }`}>
            ${Math.abs(remainingBalance).toFixed(2)}
          </div>
          {isFullyPaid && (
            <Badge variant="default" className="mt-1">
              Paid
            </Badge>
          )}
        </Card>
      </div>

      {/* Transactions Table */}
      <Table>
        {/* ... table content ... */}
      </Table>
    </div>
  )
}
```

**Key Points:**
- ✅ **Auto-fetches** on mount and when `invoiceId` changes
- ✅ **Calculates** remaining balance from summary
- ✅ **Shows "Fully Paid"** badge when `remainingBalance <= 0`
- ✅ **Auto-updates** when store changes (React re-renders)

---

## 🆚 Zustand vs TanStack Query

### **Current Zustand Approach**

```typescript
// Store
const useStore = create((set, get) => ({
  transactions: [],
  fetchTransactions: async (invoiceId) => {
    const result = await getTransactionsAction({ invoice_id: invoiceId })
    set({ transactions: result.data }) // Manual update
  },
  createTransaction: async (data) => {
    await createTransactionAction(data)
    await get().fetchTransactions(data.invoice_id) // 🎯 Manual refresh
  },
}))

// Component
function Component() {
  const { transactions, fetchTransactions, createTransaction } = useStore()
  
  useEffect(() => {
    fetchTransactions(invoiceId)
  }, [invoiceId])
  
  const handleCreate = async (data) => {
    await createTransaction(data)
    // State updates automatically
  }
}
```

### **TanStack Query Approach**

```typescript
// Query Hooks
function useTransactions(invoiceId: string) {
  return useQuery({
    queryKey: ['transactions', invoiceId],
    queryFn: () => getTransactionsAction({ invoice_id: invoiceId }),
    enabled: !!invoiceId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

function useCreateTransaction(invoiceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTransactionAction,
    
    // 🎯 AUTO-REFRESH after successful mutation
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['transactions', invoiceId]
      })
      queryClient.invalidateQueries({
        queryKey: ['transaction-summary', invoiceId]
      })
      queryClient.invalidateQueries({
        queryKey: ['invoice', invoiceId]
      })
    },
  })
}

// Component
function Component() {
  const { data: transactions, isLoading } = useTransactions(invoiceId)
  const createTransaction = useCreateTransaction(invoiceId)
  
  const handleCreate = async (data) => {
    await createTransaction(data)
    // 🎯 No manual fetch needed! Auto-refetches
  }
}
```

---

## 📊 Comparison Table

| Feature | Zustand | TanStack Query |
|---------|---------|----------------|
| **Purpose** | General state management | Server state management |
| **Caching** | Manual (persist middleware) | Automatic (stale-time, cache-time) |
| **Refetching** | Manual (`fetch()` after mutation) | Automatic (`invalidateQueries`) |
| **Request Deduping** | ❌ No | ✅ Yes (prevents duplicate requests) |
| **Background Refetch** | ❌ No | ✅ Yes (stale-while-revalidate) |
| **Optimistic Updates** | Manual | ✅ Built-in support |
| **DevTools** | Zustand DevTools | React Query DevTools |
| **Bundle Size** | ~3KB | ~14KB |
| **Learning Curve** | Low | Medium |
| **Best For** | UI state, forms, client-only state | Server data, lists, cached data |

---

## 🎯 When to Use Each

### ✅ **Keep Zustand For:**

```typescript
// UI State
const useUIStore = create((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}))

// Form State (multi-step wizard)
const useInvoiceFormStore = create((set) => ({
  currentStep: 1,
  formData: {...},
  setFormData: (data) => set({ formData: data }),
}))

// Client-only State
const useThemeStore = create((set) => ({
  theme: 'dark',
  toggleTheme: () => set((state) => ({ 
    theme: state.theme === 'dark' ? 'light' : 'dark' 
  })),
}))
```

### ✅ **Use TanStack Query For:**

```typescript
// Server Data (invoices, transactions, clients)
function useInvoices(filters) {
  return useQuery({
    queryKey: ['invoices', filters],
    queryFn: () => getInvoicesAction(filters),
  })
}

// Data with caching
function useDashboardMetrics() {
  return useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () => getDashboardMetricsAction(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Lists with pagination/filters
function useTransactions(invoiceId, page, filters) {
  return useQuery({
    queryKey: ['transactions', invoiceId, page, filters],
    queryFn: () => getTransactionsAction({ invoiceId, page, filters }),
  })
}
```

---

## 🔄 Migration Strategy (If You Choose To)

### **Step 1: Install TanStack Query**

```bash
npm install @tanstack/react-query
```

### **Step 2: Setup Query Client**

```typescript
// app/src/lib/tanstack-query.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
})
```

### **Step 3: Wrap App with Provider**

```typescript
// app/src/app/layout.tsx
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/tanstack-query'

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

### **Step 4: Migrate One Store at a Time**

Start with **transaction-store**:

```typescript
// Before (Zustand)
const { transactions, fetchByInvoiceId, createTransaction } = useTransactionStore()

// After (TanStack Query)
const { data: transactions, isLoading } = useTransactions(invoiceId)
const createTransaction = useCreateTransaction(invoiceId)
```

### **Step 5: Keep Zustand for UI State**

```typescript
// Keep these in Zustand
useUIStore (sidebar, modals, toasts)
useInvoiceFormStore (multi-step form state)
useThemeStore (dark/light mode)
```

---

## 📝 Summary

### **Why Auto-Update Works:**

1. **Database Trigger** - Auto-updates invoice status when `balance_due <= 0`
2. **Server Action** - Updates `amount_paid` and triggers the database trigger
3. **Zustand Store** - Manually refreshes store after mutations
4. **UI Component** - Subscribes to store, re-renders when data changes

### **Key Concepts:**

- ✅ **Single Source of Truth**: Database (Supabase)
- ✅ **Store is a Cache**: Holds temporary copy of server data
- ✅ **Always Refresh After Mutations**: `fetch()` after `create/update/delete`
- ✅ **Persist Middleware**: Caches in localStorage for faster loads
- ✅ **React Re-renders**: When store state changes, components update

### **TanStack Query Difference:**

| Zustand | TanStack Query |
|---------|----------------|
| Manual `fetch()` after mutation | Automatic `invalidateQueries()` |
| You control when to refresh | Auto-refreshes when queries invalidated |
| Simpler, smaller bundle | More features, larger bundle |

### **When to Migrate:**

**Keep Zustand for:**
- ✅ UI state (sidebar, modals, toasts)
- ✅ Form state (multi-step wizards)
- ✅ Client-only state (theme, preferences)

**Use TanStack Query for:**
- ✅ Server data (invoices, transactions, clients)
- ✅ Data that needs caching, refetching, syncing
- ✅ Lists with pagination/filters
- ✅ Dashboard metrics

---

## 📚 Related Documentation

- **Database Schema:** `docs/setup/supabase-erd-guide.md`
- **Server Actions:** `app/src/actions/transactions.ts`
- **Zustand Store:** `app/src/stores/transaction-store.ts`
- **Transaction List UI:** `app/src/components/shared/transactions/TransactionList.tsx`

---

*Last Updated: February 2026*  
*Invoice Generator App - Technical Documentation*
