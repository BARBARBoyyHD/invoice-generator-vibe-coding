# Invoice Generator App

A professional invoice management platform built for freelancers and small business owners. Create, manage, and export invoices with ease.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38bdf8?logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?logo=supabase)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Routing & Navigation](#routing--navigation)
- [Getting Started](#getting-started)
- [Export Functionality](#export-functionality)
- [Development](#development)
- [Documentation](#documentation)

---

## ✨ Features

### Core Features
- **📄 Invoice Management** - Create, edit, delete, and view invoices
- **👥 Client Management** - Manage client information and auto-fill in invoices
- **💰 Transaction Tracking** - Record and track payments
- **📊 Dashboard Analytics** - Revenue metrics, charts, and insights
- **🔐 Authentication** - Secure email/password login via Supabase Auth
- **📥 PDF Export** - Generate professional PDF invoices
- **📤 CSV Export** - Export transaction data to CSV

### Invoice Features
- Custom invoice numbering
- Line items with quantity and rates
- Automatic tax calculation
- Down payment support
- Multiple invoice statuses (Draft, Pending, Paid, Overdue)
- Payment terms and due dates
- Custom notes and terms

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15 | App Router, Server Components |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Styling |
| **shadcn/ui** | Latest | UI component library |
| **Zustand** | 5.x | State management |
| **React Hook Form** | 7.x | Form handling |
| **Zod** | 4.x | Schema validation |
| **Recharts** | 3.x | Dashboard charts |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Supabase** | Latest | Backend-as-a-Service |
| **PostgreSQL** | 15 | Database |
| **Supabase Auth** | - | Authentication |
| **Supabase Storage** | - | File uploads |

### Development Tools
| Technology | Purpose |
|------------|---------|
| **ESLint** | Code linting |
| **Prettier** | Code formatting |
| **pnpm** | Package manager |

---

## 📁 Project Structure

```
invoice-generator-app-vibe-coding/
├── app/                          # Next.js application
│   ├── src/
│   │   ├── app/                  # App Router pages & layouts
│   │   │   ├── (auth)/           # Public authentication routes
│   │   │   │   ├── login/
│   │   │   │   ├── signup/
│   │   │   │   └── reset-password/
│   │   │   ├── (dashboard)/      # Protected dashboard routes
│   │   │   │   ├── dashboard/    # Analytics overview
│   │   │   │   ├── invoices/     # Invoice CRUD
│   │   │   │   ├── clients/      # Client management
│   │   │   │   ├── transactions/ # Transaction history
│   │   │   │   └── settings/     # User settings
│   │   │   ├── api/              # API routes
│   │   │   │   └── invoices/     # Invoice endpoints
│   │   │   │       └── [id]/
│   │   │   │           └── pdf/  # PDF generation endpoint
│   │   │   ├── env-check/        # Environment verification
│   │   │   ├── layout.tsx        # Root layout
│   │   │   └── page.tsx          # Landing page
│   │   │
│   │   ├── components/
│   │   │   ├── ui/               # shadcn/ui components
│   │   │   ├── forms/            # Reusable form components
│   │   │   ├── layout/           # Sidebar, Navbar, Header
│   │   │   ├── shared/           # Shared components
│   │   │   │   └── transactions/
│   │   │   │       └── TransactionList.tsx  # CSV export
│   │   │   └── invoices/
│   │   │       └── shared/
│   │   │           ├── invoice-pdf.tsx      # PDF template
│   │   │           └── invoice-pdf-document.tsx
│   │   │
│   │   ├── actions/              # Server Actions
│   │   │   ├── invoices.ts       # Invoice CRUD operations
│   │   │   ├── clients.ts        # Client operations
│   │   │   └── transactions.ts   # Transaction operations
│   │   │
│   │   ├── stores/               # Zustand state stores
│   │   │   ├── auth-store.ts
│   │   │   ├── invoice-store.ts
│   │   │   └── ui-store.ts
│   │   │
│   │   ├── hooks/                # Custom React hooks
│   │   ├── lib/                  # Utilities
│   │   │   ├── supabase/         # Supabase clients
│   │   │   └── utils/            # Helper functions
│   │   └── types/                # TypeScript type definitions
│   │
│   ├── public/                   # Static assets
│   └── package.json
│
├── docs/                         # Project documentation
│   ├── projects/
│   │   ├── 01-business-requirements.md (BRD)
│   │   ├── 02-project-execution-plan.md (PEP)
│   │   └── 03-implementation-and-technical-architecture.md (ITA)
│   ├── design/
│   │   └── stitch-assets/        # Design mockups
│   └── setup/
│       └── supabase-erd-guide.md # Database schema
│
└── openspec/                     # OpenSpec configuration
    └── config.yaml               # Project context & rules
```

---

## 🗺️ Routing & Navigation

### Public Routes (Authentication Required)

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `app/page.tsx` | Landing page |
| `/login` | `app/(auth)/login/` | User login |
| `/signup` | `app/(auth)/signup/` | User registration |
| `/reset-password` | `app/(auth)/reset-password/` | Password reset |

### Protected Routes (Dashboard)

All routes under `(dashboard)` require authentication:

| Route | Component | Description |
|-------|-----------|-------------|
| `/dashboard` | `app/(dashboard)/dashboard/` | Analytics overview |
| `/invoices` | `app/(dashboard)/invoices/` | Invoice list & management |
| `/invoices/new` | Invoice creation form | Create new invoice |
| `/invoices/[id]` | Invoice detail view | View/edit invoice |
| `/clients` | `app/(dashboard)/clients/` | Client management |
| `/transactions` | `app/(dashboard)/transactions/` | Transaction history |
| `/settings` | `app/(dashboard)/settings/` | User settings |

### API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/invoices/[id]/pdf` | GET | Generate PDF invoice |

### Route Groups

The app uses Next.js **Route Groups** to organize routes:

- `(auth)` - Public authentication pages (no sidebar layout)
- `(dashboard)` - Protected pages with sidebar navigation

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **pnpm** package manager
- **Supabase** account (free tier)

### 1. Clone and Install

```bash
cd app
pnpm install
```

### 2. Environment Setup

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_APP_NAME="Invoice Generator"
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Navigate to **SQL Editor**
3. Run the schema from `docs/setup/supabase-erd-guide.md`

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📤 Export Functionality

### PDF Export (Invoices)

The app generates professional PDF invoices using **@react-pdf/renderer**.

#### How It Works

1. **PDF Template** (`src/components/invoices/shared/invoice-pdf.tsx`)
   - Uses `@react-pdf/renderer` components (`Document`, `Page`, `View`, `Text`)
   - Styled with `StyleSheet.create()` for consistent formatting
   - Includes: header, client info, line items, totals, notes, footer

2. **API Endpoint** (`src/app/api/invoices/[id]/pdf/route.ts`)
   - Fetches invoice data via Server Action
   - Renders PDF using `renderToBuffer()`
   - Returns PDF blob with proper headers

3. **Download Flow**
   ```
   User clicks "Download PDF" 
   → Calls /api/invoices/[id]/pdf
   → Server generates PDF buffer
   → Returns blob with Content-Disposition: attachment
   → Browser downloads invoice-[id].pdf
   ```

#### PDF Features

- Professional layout with company branding
- Status badge (Draft, Pending, Paid, Overdue)
- Client billing information
- Itemized line items table
- Automatic calculations (subtotal, tax, down payment, total)
- Payment terms and due dates
- Custom notes section
- Footer with generation date

#### Usage

```tsx
// Download PDF from invoice detail page
const downloadPDF = (invoiceId: string) => {
  window.open(`/api/invoices/${invoiceId}/pdf`, '_blank')
}
```

---

### CSV Export (Transactions)

Export transaction data to CSV for external analysis (Excel, Google Sheets).

#### How It Works

1. **CSV Generation** (`src/components/shared/transactions/TransactionList.tsx`)
   - Extracts transaction data from filtered list
   - Formats data into CSV rows
   - Creates Blob with `text/csv` MIME type
   - Triggers browser download

2. **CSV Format**
   ```csv
   Date,Amount,Payment Method,Reference,Notes
   2026-03-01,150.00,Bank Transfer,REF001,"Payment for Invoice #123"
   2026-03-02,75.50,Credit Card,REF002,"Partial payment"
   ```

3. **Export Flow**
   ```
   User clicks "Export CSV"
   → Formats transactions to CSV string
   → Creates Blob with CSV content
   → Creates temporary <a> element
   → Triggers download: transactions-[invoiceId]-[date].csv
   → Revokes object URL
   ```

#### Implementation

```tsx
const handleExport = () => {
  const headers = ["Date", "Amount", "Payment Method", "Reference", "Notes"]
  const rows = filteredTransactions.map((t) => [
    format(new Date(t.payment_date), "yyyy-MM-dd"),
    t.amount.toFixed(2),
    t.payment_method,
    t.reference_number || "",
    t.notes || "",
  ])

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `transactions-${invoiceId}-${format(new Date(), "yyyy-MM-dd")}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
```

#### CSV Features

- Exports all filtered transactions
- Properly escapes values with quotes
- ISO date format (YYYY-MM-DD)
- Fixed decimal places for amounts
- Timestamped filename for versioning

---

## 💻 Development

### Commands

```bash
# Development
pnpm dev          # Start dev server (http://localhost:3000)

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run ESLint
```

### Adding shadcn/ui Components

```bash
cd app
npx shadcn@latest add <component-name>

# Examples
npx shadcn@latest add popover
npx shadcn@latest add tabs
npx shadcn@latest add dialog
```

### State Management (Zustand)

All form state and global state is managed with Zustand:

```tsx
// src/stores/invoice-store.ts
import { create } from 'zustand'

interface InvoiceStore {
  invoices: Invoice[]
  setInvoices: (invoices: Invoice[]) => void
}

export const useInvoiceStore = create<InvoiceStore>((set) => ({
  invoices: [],
  setInvoices: (invoices) => set({ invoices }),
}))
```

### Server Actions

All CRUD operations use Server Actions:

```tsx
// src/actions/invoices.ts
'use server'

export async function createInvoice(data: InvoiceFormData) {
  // Database operations
}
```

---

## 📚 Documentation

| Document | Description | Location |
|----------|-------------|----------|
| **BRD** | Business Requirements | `docs/projects/01-business-requirements.md` |
| **PEP** | Project Execution Plan | `docs/projects/02-project-execution-plan.md` |
| **ITA** | Technical Architecture | `docs/projects/03-implementation-and-technical-architecture.md` |
| **Database** | Supabase ERD & Schema | `docs/setup/supabase-erd-guide.md` |
| **Design** | Stitch Design Assets | `docs/design/stitch-assets/` |
| **Auth** | Authentication UI/UX | `docs/design/auth-design-notes.md` |

---

## 🔐 Security

- **Row Level Security (RLS)** - Users can only access their own data
- **Environment Variables** - All secrets stored locally (not committed)
- **Password Requirements** - Minimum 8 characters
- **JWT Tokens** - Stored in HTTP-only cookies
- **Rate Limiting** - Supabase default on auth endpoints
- **Input Validation** - All inputs validated with Zod schemas

---

## 🎨 Design System

**Theme:** Dark theme with indigo/blue gradient backgrounds

| Property | Value |
|----------|-------|
| **Primary Color** | Blue (#2b8cee) |
| **Background** | Dark gradient (indigo-900 → blue-900) |
| **Font** | Inter |
| **Border Radius** | 8px |
| **Layout** | Sidebar navigation (left side) |

---

## 📦 Dependencies

### Core
- `next@16.1.6` - React framework
- `react@19.2.3` - UI library
- `typescript@5.x` - Type safety

### Styling
- `tailwindcss@4.x` - Utility-first CSS
- `@tailwindcss/postcss@4` - PostCSS plugin

### UI Components
- `radix-ui@1.4.3` - Primitive components
- `lucide-react@0.575.0` - Icon library
- `class-variance-authority@0.7.1` - Component variants

### State & Forms
- `zustand@5.0.11` - State management
- `react-hook-form@7.7.12` - Form handling
- `@hookform/resolvers@5.2.2` - Form validation

### Validation
- `zod@4.3.6` - Schema validation

### Backend
- `@supabase/supabase-js@2.97.0` - Supabase client
- `@supabase/ssr@0.8.0` - SSR utilities

### PDF & Charts
- `@react-pdf/renderer@4.3.2` - PDF generation
- `recharts@3.7.0` - Charts
- `date-fns@4.1.0` - Date utilities

---

## 🤝 Contributing

This is a personal project. Contributions welcome!

---

## 📄 License

Proprietary - All rights reserved.

---

**Built with ❤️ for freelancers and small business owners**

---

*Last Updated: March 2026*
