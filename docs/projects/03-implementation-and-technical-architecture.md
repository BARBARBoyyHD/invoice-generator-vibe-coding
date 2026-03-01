# IMPLEMENTATION & TECHNICAL ARCHITECTURE
## Invoice Generator App
### Freelancer Invoice Management Platform

---

| Attribute | Value |
|-----------|-------|
| Document ID | DOC-INV-GEN-ITA-001 |
| Version | 2.0 (Revised) |
| Status | Draft |
| Author | Solution Architecture Team |
| Created | February 2026 |
| Last Updated | February 2026 |
| Reviewed By | Tech Lead, Security Team |
| Approved By | Product Owner |

---

## TABLE OF CONTENTENTS

1. [Executive Summary](#1-executive-summary)
2. [Architecture Principles](#2-architecture-principles)
3. [Technology Stack](#3-technology-stack)
4. [Application Architecture](#4-application-architecture)
5. [API Architecture](#5-api-architecture)
6. [Component Architecture](#6-component-architecture)
7. [State Management (Zustand)](#7-state-management-zustand)
8. [Data Architecture](#8-data-architecture)
9. [Security Architecture](#9-security-architecture)
10. [Development Standards](#10-development-standards)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Purpose

This document defines the technical architecture for the Invoice Generator App with focus on:
- **DRY Principle**: Reusable components, helpers, and utilities
- **Zustand**: Centralized state management for forms and global state
- **Next.js Server Actions**: Type-safe API routes with standardized structure
- **Security-First**: Row Level Security, authentication, authorization

### 1.2 Architecture Principles

| Principle | Description |
|-----------|-------------|
| **DRY (Don't Repeat Yourself)** | Extract common logic into reusable components, hooks, utilities |
| **Single Responsibility** | Each component/hook/function does one thing well |
| **Type Safety** | TypeScript throughout, Zod for validation |
| **Server-First** | Maximize Server Components, minimize client bundle |
| **Centralized State** | Zustand for all form state and global state |
| **Standardized API** | RESTful conventions with consistent response format |

---

## 2. ARCHITECTURE PRINCIPLES

### 2.1 DRY Implementation Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    DRY ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              REUSABLE LAYERS                          │   │
│  │                                                       │   │
│  │  1. UI Components (shadcn/ui) - 40+ reusable items   │   │
│  │  2. Form Components - Reusable form patterns          │   │
│  │  3. Custom Hooks - Encapsulated logic                 │   │
│  │  4. Zustand Stores - Centralized state                │   │
│  │  5. Utility Functions - Common helpers                │   │
│  │  6. Zod Schemas - Reusable validation                 │   │
│  │  7. API Handlers - Standardized responses             │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Code Reusability Targets:                                  │
│  • Component Reuse Rate: > 80%                              │
│  • Logic Duplication: < 5%                                  │
│  • Utility Coverage: > 90%                                  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. TECHNOLOGY STACK

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Framework** | Next.js | 15.x | App Router, Server Actions |
| **Language** | TypeScript | 5.x | Type safety |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS |
| **UI Components** | shadcn/ui | 2026 | Reusable components |
| **State Management** | Zustand | 5.x | Forms + global state |
| **Validation** | Zod | 3.x | Schema validation |
| **Forms** | React Hook Form | 8.x | Form handling (with Zustand) |
| **Charts** | Recharts | 2.x | Dashboard analytics |
| **Backend** | Supabase | Latest | DB, Auth, Storage |
| **API** | Next.js Server Actions | Latest | Type-safe API |

---

## 4. APPLICATION ARCHITECTURE

### 4.1 Project Structure (DRY-Focused)

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── invoices/
│   │   │   ├── page.tsx              # List invoices
│   │   │   ├── new/
│   │   │   │   └── page.tsx          # Create invoice
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # View invoice
│   │   │       └── edit/
│   │   │           └── page.tsx      # Edit invoice
│   │   ├── clients/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── transactions/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── api/
│   │   └── v1/
│   │       ├── admin/
│   │       │   ├── invoices/
│   │       │   │   ├── route.ts              # GET (list), POST (create)
│   │       │   │   ├── [id]/
│   │       │   │   │   └── route.ts          # GET (one), PUT (update)
│   │       │   │   ├── [id]/delete/
│   │       │   │   │   └── route.ts          # DELETE (soft)
│   │       │   │   └── bulk-delete/
│   │       │   │       └── route.ts          # POST (bulk delete)
│   │       │   ├── clients/
│   │       │   │   ├── route.ts
│   │       │   │   ├── [id]/
│   │       │   │   │   └── route.ts
│   │       │   │   └── [id]/delete/
│   │       │   │       └── route.ts
│   │       │   ├── transactions/
│   │       │   │   ├── route.ts
│   │       │   │   ├── [id]/
│   │       │   │   │   └── route.ts
│   │       │   │   └── [id]/delete/
│   │       │   │       └── route.ts
│   │       │   ├── receipts/
│   │       │   │   ├── route.ts
│   │       │   │   └── [id]/
│   │       │   │       └── route.ts
│   │       │   ├── dashboard/
│   │       │   │   ├── revenue/
│   │       │   │   │   └── route.ts
│   │       │   │   └── analytics/
│   │       │   │       └── route.ts
│   │       │   ├── auth/
│   │       │   │   ├── me/
│   │       │   │   │   └── route.ts
│   │       │   │   └── update-profile/
│   │       │   │       └── route.ts
│   │       │   └── upload/
│   │       │       └── route.ts
│   │       └── public/
│   │           └── invoices/
│   │               └── [id]/
│   │                   └── route.ts
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ui/                        # shadcn/ui (40+ reusable components)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── chart.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── badge.tsx
│   │   ├── skeleton.tsx
│   │   ├── toast.tsx
│   │   ├── form.tsx
│   │   └── ...
│   │
│   ├── forms/                     # Reusable form components
│   │   ├── invoice-form.tsx       # Used in create + edit
│   │   ├── client-form.tsx
│   │   ├── payment-form.tsx
│   │   └── profile-form.tsx
│   │
│   ├── dashboard/
│   │   ├── revenue-overview.tsx
│   │   ├── monthly-chart.tsx
│   │   └── payment-status-chart.tsx
│   │
│   ├── invoices/
│   │   ├── invoice-list.tsx
│   │   ├── invoice-card.tsx
│   │   └── invoice-items-table.tsx
│   │
│   ├── clients/
│   │   ├── client-list.tsx
│   │   └── client-card.tsx
│   │
│   ├── layout/
│   │   ├── app-sidebar.tsx
│   │   ├── app-navbar.tsx
│   │   └── nav-links.tsx
│   │
│   └── shared/                    # Shared across modules
│       ├── data-table.tsx
│       ├── pagination.tsx
│       ├── search-input.tsx
│       ├── filter-dropdown.tsx
│       ├── loading-spinner.tsx
│       └── empty-state.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   │
│   ├── api/                       # API helpers (DRY)
│   │   ├── base-handler.ts        # Common API logic
│   │   ├── response-handler.ts    # Standardized responses
│   │   └── error-handler.ts       # Error handling
│   │
│   ├── utils/                     # Utility functions (DRY)
│   │   ├── cn.ts
│   │   ├── format.ts
│   │   ├── calculate.ts
│   │   └── validators.ts
│   │
│   ├── constants/
│   │   ├── routes.ts
│   │   └── config.ts
│   │
│   └── validations/               # Zod schemas (reusable)
│       ├── invoice.schema.ts
│       ├── client.schema.ts
│       └── auth.schema.ts
│
├── hooks/                         # Custom hooks (DRY logic)
│   ├── use-auth.ts
│   ├── use-invoices.ts
│   ├── use-clients.ts
│   ├── use-transactions.ts
│   ├── use-dashboard.ts
│   ├── use-upload.ts
│   └── use-debounce.ts
│
├── stores/                        # Zustand stores (Centralized state)
│   ├── auth-store.ts
│   ├── invoice-store.ts
│   ├── invoice-form-store.ts
│   ├── client-store.ts
│   ├── client-form-store.ts
│   ├── transaction-store.ts
│   ├── dashboard-store.ts
│   └── ui-store.ts
│
├── types/
│   ├── database.ts
│   ├── invoice.ts
│   ├── client.ts
│   ├── transaction.ts
│   └── api.ts
│
└── middleware.ts
```

---

## 5. API ARCHITECTURE

### 5.1 API Route Structure

**Convention:** `/api/v1/admin/{resource}/{action}/{id}`

| Method | Route | Description | Handler |
|--------|-------|-------------|---------|
| **GET** | `/api/v1/admin/invoices` | List all invoices | `GET handler` |
| **POST** | `/api/v1/admin/invoices` | Create invoice | `POST handler` |
| **GET** | `/api/v1/admin/invoices/:id` | Get single invoice | `GET handler` |
| **PUT** | `/api/v1/admin/invoices/:id` | Update invoice | `PUT handler` |
| **DELETE** | `/api/v1/admin/invoices/:id/delete` | Soft delete invoice | `DELETE handler` |
| **POST** | `/api/v1/admin/invoices/bulk-delete` | Bulk delete | `POST handler` |
| **GET** | `/api/v1/admin/clients` | List clients | `GET handler` |
| **POST** | `/api/v1/admin/clients` | Create client | `POST handler` |
| **GET** | `/api/v1/admin/clients/:id` | Get client | `GET handler` |
| **PUT** | `/api/v1/admin/clients/:id` | Update client | `PUT handler` |
| **DELETE** | `/api/v1/admin/clients/:id/delete` | Delete client | `DELETE handler` |
| **GET** | `/api/v1/admin/transactions` | List transactions | `GET handler` |
| **POST** | `/api/v1/admin/transactions` | Create transaction | `POST handler` |
| **GET** | `/api/v1/admin/dashboard/revenue` | Get revenue data | `GET handler` |
| **GET** | `/api/v1/admin/dashboard/analytics` | Get analytics | `GET handler` |
| **POST** | `/api/v1/admin/upload` | Upload file | `POST handler` |

### 5.2 Standardized API Response Format

```typescript
// types/api.ts
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

### 5.3 Base API Handler (DRY)

```typescript
// lib/api/base-handler.ts
import { NextRequest, NextResponse } from 'next/server';
import { ApiResponse } from '@/types/api';
import { createClient } from '@/lib/supabase/server';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface HandlerOptions<T> {
  method: HttpMethod;
  handler: (req: NextRequest, supabase: any) => Promise<T>;
  requireAuth?: boolean;
}

export function createApiHandler<T>({
  method,
  handler,
  requireAuth = true,
}: HandlerOptions<T>) {
  return async (req: NextRequest) => {
    try {
      // Initialize Supabase client
      const supabase = await createClient();
      
      // Check authentication
      if (requireAuth) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          return NextResponse.json<ApiResponse>({
            success: false,
            error: {
              code: 'UNAUTHORIZED',
              message: 'Authentication required',
            },
          }, { status: 401 });
        }
      }
      
      // Execute handler
      const data = await handler(req, supabase);
      
      // Return success response
      return NextResponse.json<ApiResponse<T>>({
        success: true,
        data,
      });
      
    } catch (error) {
      console.error(`API Error (${method}):`, error);
      
      return NextResponse.json<ApiResponse>({
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      }, { status: 500 });
    }
  };
}

// Helper functions for common responses
export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>({
    success: true,
    data,
  }, { status });
}

export function errorResponse(
  code: string,
  message: string,
  status = 400,
  details?: any
) {
  return NextResponse.json<ApiResponse>({
    success: false,
    error: { code, message, details },
  }, { status });
}

export function paginatedResponse<T>(
  items: T[],
  page: number,
  limit: number,
  total: number
) {
  return NextResponse.json<ApiResponse<PaginatedResponse<T>>>({
    success: true,
    data: {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
}
```

### 5.4 Example API Route Implementation

```typescript
// app/api/v1/admin/invoices/route.ts
import { NextRequest } from 'next/server';
import { createApiHandler, successResponse, errorResponse } from '@/lib/api/base-handler';
import { invoiceSchema } from '@/lib/validations/invoice.schema';
import { z } from 'zand';

// GET /api/v1/admin/invoices - List all invoices
export const GET = createApiHandler({
  method: 'GET',
  handler: async (req, supabase) => {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    
    const { data: { user } } = await supabase.auth.getUser();
    
    let query = supabase
      .from('invoices')
      .select('*', { count: 'exact' })
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error, count } = await query
      .range((page - 1) * limit, page * limit - 1);
    
    if (error) throw error;
    
    return {
      items: data,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    };
  },
});

// POST /api/v1/admin/invoices - Create invoice
export const POST = createApiHandler({
  method: 'POST',
  handler: async (req, supabase) => {
    const body = await req.json();
    
    // Validate with Zod schema
    const validatedData = invoiceSchema.parse(body);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    // Create invoice
    const { data, error } = await supabase
      .from('invoices')
      .insert({
        ...validatedData,
        user_id: user!.id,
      })
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
});
```

### 5.5 Example API Route with ID

```typescript
// app/api/v1/admin/invoices/[id]/route.ts
import { NextRequest } from 'next/server';
import { createApiHandler, successResponse, errorResponse } from '@/lib/api/base-handler';
import { invoiceSchema } from '@/lib/validations/invoice.schema';

// GET /api/v1/admin/invoices/:id - Get single invoice
export const GET = createApiHandler({
  method: 'GET',
  handler: async (req, { params }) => {
    const { id } = params;
    const { data: { user } } = await supabase.auth.getUser();
    
    const { data, error } = await supabase
      .from('invoices')
      .select(`
        *,
        clients (*),
        transactions (*)
      `)
      .eq('id', id)
      .eq('user_id', user!.id)
      .single();
    
    if (error) throw error;
    if (!data) throw new Error('Invoice not found');
    
    return data;
  },
});

// PUT /api/v1/admin/invoices/:id - Update invoice
export const PUT = createApiHandler({
  method: 'PUT',
  handler: async (req, { params }) => {
    const { id } = params;
    const body = await req.json();
    const { data: { user } } = await supabase.auth.getUser();
    
    // Validate partial update
    const validatedData = invoiceSchema.partial().parse(body);
    
    const { data, error } = await supabase
      .from('invoices')
      .update({
        ...validatedData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', user!.id)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
});
```

### 5.6 Delete Route (Soft Delete)

```typescript
// app/api/v1/admin/invoices/[id]/delete/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createApiHandler } from '@/lib/api/base-handler';

// DELETE /api/v1/admin/invoices/:id/delete - Soft delete
export const DELETE = createApiHandler({
  method: 'DELETE',
  handler: async (req, { params }) => {
    const { id } = params;
    const { data: { user } } = await supabase.auth.getUser();
    
    // Soft delete - update status to 'cancelled'
    const { data, error } = await supabase
      .from('invoices')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', user!.id)
      .select()
      .single();
    
    if (error) throw error;
    
    return { success: true, invoice: data };
  },
});
```

---

## 6. COMPONENT ARCHITECTURE

### 6.1 Reusable Component Pattern

```typescript
// components/shared/data-table.tsx
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export function DataTable<T>({
  data,
  columns,
  isLoading,
  emptyMessage = 'No data available',
}: DataTableProps<T>) {
  if (isLoading) {
    return <DataTableSkeleton />;
  }
  
  if (data.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }
  
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.key}>{column.title}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={(row as any).id}>
            {columns.map((column) => (
              <TableCell key={column.key}>
                {column.render ? column.render(row) : (row as any)[column.key]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// Usage example:
// <DataTable
//   data={invoices}
//   columns={invoiceColumns}
//   isLoading={isLoading}
// />
```

### 6.2 Reusable Form Component

```typescript
// components/forms/invoice-form.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { invoiceSchema, type InvoiceFormData } from '@/lib/validations/invoice.schema';
import { useInvoiceStore } from '@/stores/invoice-form-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InvoiceFormProps {
  invoice?: Invoice;
  onSuccess?: () => void;
}

export function InvoiceForm({ invoice, onSuccess }: InvoiceFormProps) {
  // Use Zustand for form state
  const { formData, setFormData, resetForm } = useInvoiceStore();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: invoice || formData,
  });
  
  const onSubmit = async (data: InvoiceFormData) => {
    try {
      // Use Zustand action to save
      await useInvoiceStore.getState().saveInvoice(data, invoice?.id);
      onSuccess?.();
    } catch (error) {
      console.error('Failed to save invoice:', error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Reusable form fields */}
      <FormField
        label="Client Name"
        error={errors.client_name?.message}
      >
        <Input {...register('client_name')} />
      </FormField>
      
      <FormField
        label="Amount"
        error={errors.total?.message}
      >
        <Input type="number" {...register('total')} />
      </FormField>
      
      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Invoice'}
        </Button>
        <Button type="button" variant="outline" onClick={resetForm}>
          Reset
        </Button>
      </div>
    </form>
  );
}

// Reusable FormField component (DRY)
interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
```

---

## 7. STATE MANAGEMENT (ZUSTAND)

### 7.1 Why Zustand for Forms?

- ✅ **No Provider needed** - Import store directly
- ✅ **Simple API** - Minimal boilerplate
- ✅ **Type-safe** - Full TypeScript support
- ✅ **Persistent state** - Easy localStorage integration
- ✅ **DevTools support** - Built-in debugging

### 7.2 Invoice Form Store

```typescript
// stores/invoice-form-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Invoice, InvoiceFormData } from '@/types/invoice';
import { createClient } from '@/lib/supabase/client';

interface InvoiceFormState {
  // State
  formData: InvoiceFormData | null;
  isLoading: boolean;
  error: string | null;
  lastSaved: Date | null;
  
  // Actions
  setFormData: (data: InvoiceFormData) => void;
  updateField: <K extends keyof InvoiceFormData>(key: K, value: InvoiceFormData[K]) => void;
  resetForm: () => void;
  saveInvoice: (data: InvoiceFormData, id?: string) => Promise<void>;
  deleteInvoice: (id: string) => Promise<void>;
  calculateTotals: () => void;
}

export const useInvoiceFormStore = create<InvoiceFormState>()(
  persist(
    (set, get) => ({
      // Initial state
      formData: null,
      isLoading: false,
      error: null,
      lastSaved: null,
      
      // Set complete form data
      setFormData: (data) => set({ formData: data }),
      
      // Update single field (DRY - reusable)
      updateField: (key, value) => set((state) => ({
        formData: state.formData ? {
          ...state.formData,
          [key]: value,
          updated_at: new Date().toISOString(),
        } : null,
      })),
      
      // Reset form
      resetForm: () => set({
        formData: null,
        error: null,
        lastSaved: null,
      }),
      
      // Save invoice (reusable across create/edit)
      saveInvoice: async (data, id) => {
        set({ isLoading: true, error: null });
        
        try {
          const supabase = createClient();
          
          if (id) {
            // Update existing
            const { data: updated, error } = await supabase
              .from('invoices')
              .update({ ...data, updated_at: new Date().toISOString() })
              .eq('id', id)
              .select()
              .single();
            
            if (error) throw error;
            set({ formData: updated, lastSaved: new Date() });
          } else {
            // Create new
            const { data: created, error } = await supabase
              .from('invoices')
              .insert({ ...data, user_id: (await supabase.auth.getUser()).data.user!.id })
              .select()
              .single();
            
            if (error) throw error;
            set({ formData: created, lastSaved: new Date() });
          }
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to save' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
      
      // Delete invoice
      deleteInvoice: async (id) => {
        set({ isLoading: true, error: null });
        
        try {
          const supabase = createClient();
          const { error } = await supabase
            .from('invoices')
            .update({ status: 'cancelled' })
            .eq('id', id);
          
          if (error) throw error;
          get().resetForm();
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to delete' });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
      
      // Auto-calculate totals (DRY - single source of truth)
      calculateTotals: () => {
        const { formData } = get();
        if (!formData) return;
        
        const subtotal = formData.items.reduce(
          (sum, item) => sum + (item.price * item.quantity),
          0
        );
        const taxAmount = subtotal * (formData.tax_rate / 100);
        const total = subtotal + taxAmount;
        
        set({
          formData: {
            ...formData,
            subtotal,
            tax_amount: taxAmount,
            total,
            balance_due: total - formData.amount_paid,
          },
        });
      },
    }),
    {
      name: 'invoice-form-storage', // localStorage key
      partialize: (state) => ({ formData: state.formData }), // Only persist form data
    }
  )
);
```

### 7.3 Client Store (Similar Pattern)

```typescript
// stores/client-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Client } from '@/types/client';
import { createClient } from '@/lib/supabase/client';

interface ClientStore {
  // State
  clients: Client[];
  selectedClient: Client | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchClients: () => Promise<void>;
  selectClient: (client: Client | null) => void;
  createClient: (data: Partial<Client>) => Promise<void>;
  updateClient: (id: string, data: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<void>;
  searchClients: (query: string) => Client[];
}

export const useClientStore = create<ClientStore>()(
  persist(
    (set, get) => ({
      clients: [],
      selectedClient: null,
      isLoading: false,
      error: null,
      
      fetchClients: async () => {
        set({ isLoading: true });
        const supabase = createClient();
        const { data, error } = await supabase.from('clients').select('*');
        if (error) throw error;
        set({ clients: data, isLoading: false });
      },
      
      selectClient: (client) => set({ selectedClient: client }),
      
      createClient: async (data) => {
        const supabase = createClient();
        const { data: created } = await supabase.from('clients').insert(data);
        set((state) => ({ clients: [...state.clients, created] }));
      },
      
      updateClient: async (id, data) => {
        const supabase = createClient();
        await supabase.from('clients').update(data).eq('id', id);
        set((state) => ({
          clients: state.clients.map(c => c.id === id ? { ...c, ...data } : c),
        }));
      },
      
      deleteClient: async (id) => {
        const supabase = createClient();
        await supabase.from('clients').delete().eq('id', id);
        set((state) => ({
          clients: state.clients.filter(c => c.id !== id),
        }));
      },
      
      // Reusable search function
      searchClients: (query) => {
        const { clients } = get();
        return clients.filter(c =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.email?.toLowerCase().includes(query.toLowerCase())
        );
      },
    }),
    {
      name: 'client-storage',
      partialize: (state) => ({ clients: state.clients }),
    }
  )
);
```

### 7.4 Dashboard Store (for Analytics)

```typescript
// stores/dashboard-store.ts
import { create } from 'zustand';
import { createClient } from '@/lib/supabase/client';

interface DashboardState {
  // Metrics
  totalRevenue: number;
  paidRevenue: number;
  pendingRevenue: number;
  overdueAmount: number;
  totalInvoices: number;
  monthlyData: Array<{ month: string; revenue: number }>;
  
  // State
  isLoading: boolean;
  dateRange: { start: Date; end: Date };
  error: string | null;
  
  // Actions
  fetchDashboardData: () => Promise<void>;
  setDateRange: (start: Date, end: Date) => void;
  refreshData: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  totalRevenue: 0,
  paidRevenue: 0,
  pendingRevenue: 0,
  overdueAmount: 0,
  totalInvoices: 0,
  monthlyData: [],
  isLoading: false,
  dateRange: {
    start: new Date(new Date().getFullYear(), 0, 1),
    end: new Date(),
  },
  error: null,
  
  fetchDashboardData: async () => {
    set({ isLoading: true });
    const supabase = createClient();
    const { dateRange } = get();
    
    // Fetch revenue metrics
    const { data: revenue } = await supabase.rpc('get_revenue_metrics', {
      start_date: dateRange.start.toISOString(),
      end_date: dateRange.end.toISOString(),
    });
    
    // Fetch monthly trend
    const { data: monthly } = await supabase.rpc('get_monthly_revenue', {
      start_date: dateRange.start.toISOString(),
      end_date: dateRange.end.toISOString(),
    });
    
    set({
      totalRevenue: revenue?.total || 0,
      paidRevenue: revenue?.paid || 0,
      pendingRevenue: revenue?.pending || 0,
      overdueAmount: revenue?.overdue || 0,
      totalInvoices: revenue?.count || 0,
      monthlyData: monthly || [],
      isLoading: false,
    });
  },
  
  setDateRange: (start, end) => {
    set({ dateRange: { start, end } });
    get().fetchDashboardData();
  },
  
  refreshData: () => get().fetchDashboardData(),
}));
```

---

## 8. DATA ARCHITECTURE

### 8.1 Database Schema (Same as before with RLS)

[Include the same database schema from previous ITA with RLS policies]

### 8.2 Reusable Database Queries

```typescript
// lib/db/queries/invoice-queries.ts
import { createClient } from '@/lib/supabase/server';

// DRY: Reusable query functions
export const invoiceQueries = {
  // Get all invoices for user
  getAll: async (userId: string, filters?: { status?: string }) => {
    const supabase = createClient();
    let query = supabase
      .from('invoices')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);
    
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    
    return query.order('created_at', { ascending: false });
  },
  
  // Get single invoice with relations
  getById: async (userId: string, id: string) => {
    const supabase = createClient();
    return supabase
      .from('invoices')
      .select(`
        *,
        clients (*),
        transactions (*)
      `)
      .eq('id', id)
      .eq('user_id', userId)
      .single();
  },
  
  // Create invoice
  create: async (userId: string, data: any) => {
    const supabase = createClient();
    return supabase
      .from('invoices')
      .insert({ ...data, user_id: userId })
      .select()
      .single();
  },
  
  // Update invoice
  update: async (userId: string, id: string, data: any) => {
    const supabase = createClient();
    return supabase
      .from('invoices')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();
  },
};
```

---

## 9. SECURITY ARCHITECTURE

[Same security architecture with RLS, authentication, etc.]

---

## 10. DEVELOPMENT STANDARDS

### 10.1 DRY Checklist

Before committing code, ask:
- [ ] Can this logic be extracted to a utility function?
- [ ] Can this component be made reusable?
- [ ] Is this validation schema already defined?
- [ ] Can I use an existing hook?
- [ ] Is this state already in a store?
- [ ] Am I duplicating API logic?

### 10.2 Code Organization

| Pattern | Location | Example |
|---------|----------|---------|
| UI Components | `components/ui/` | `button.tsx`, `card.tsx` |
| Form Components | `components/forms/` | `invoice-form.tsx` |
| Shared Components | `components/shared/` | `data-table.tsx` |
| Hooks | `hooks/` | `useInvoices.ts` |
| Stores | `stores/` | `invoice-store.ts` |
| Utilities | `lib/utils/` | `format.ts`, `calculate.ts` |
| Validations | `lib/validations/` | `invoice.schema.ts` |
| API Handlers | `lib/api/` | `base-handler.ts` |

---

*This document is part of the Invoice Generator App Project Documentation*
*Location: `/docs/projects/01/03-implementation-and-technical-architecture.md`*
