# Invoice Generator App

A professional invoice management platform for freelancers and small business owners.

**Tech Stack:**
- Next.js 16 (App Router, Server Components)
- TypeScript 5.x
- Tailwind CSS 4.x
- Supabase (Auth + Database + Storage)
- Zustand (State Management)
- **shadcn/ui** (UI Component Library)

---

## 🎨 UI Components (shadcn/ui)

This project uses **shadcn/ui** for beautiful, accessible, and customizable UI components.

### Installed Components

**Form Components:**
- `Button` - Interactive button with variants
- `Input` - Text input field
- `Label` - Form field label
- `Select` - Dropdown selector
- `Checkbox` - Checkbox input
- `Textarea` - Multi-line text input

**Layout Components:**
- `Card` - Content container with header, content, footer
- `Separator` - Visual divider
- `ScrollArea` - Styled scrollable area

**Data Display:**
- `Table` - Data table with rows and cells
- `Badge` - Status indicator label

**Feedback:**
- `Skeleton` - Loading placeholder
- `Sonner` - Toast notifications
- `Alert` - Alert messages

**Overlay:**
- `Dialog` - Modal dialog
- `DropdownMenu` - Context menu

### Component Usage Examples

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

// Button with variants
<Button variant="default">Click me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>

// Card layout
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
</Card>
```

### Adding New Components

To add more shadcn/ui components:

```bash
cd app
npx shadcn@latest add <component-name>
```

Example:
```bash
npx shadcn@latest add popover
npx shadcn@latest add tabs
```

**Documentation:** [shadcn/ui Documentation](https://ui.shadcn.com)

### Design System

**Theme:** Dark theme (default)
- **Primary Color:** Blue (#2b8cee)
- **Border Radius:** 8px
- **Font:** Inter

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or pnpm package manager
- Supabase account (free tier)

### 1. Clone and Install

```bash
cd app
npm install
```

### 2. Environment Setup

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_NAME="Invoice Generator"
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Where to find credentials:**
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Settings** → **API**
4. Copy **Project URL** and **anon/public key**

### 3. Database Setup

Run the SQL schema in Supabase SQL Editor:

1. Open Supabase Dashboard
2. Navigate to **SQL Editor**
3. Copy the SQL script from `../docs/setup/supabase-erd-guide.md`
4. Paste and run the script
5. Verify all 6 tables are created

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Public auth routes
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── reset-password/
│   │   ├── (dashboard)/        # Protected dashboard routes
│   │   │   ├── dashboard/
│   │   │   ├── invoices/
│   │   │   ├── clients/
│   │   │   ├── transactions/
│   │   │   └── settings/
│   │   └── env-check/          # Environment verification page
│   │
│   ├── components/             # React components
│   │   ├── layout/             # Sidebar, Navbar, Header
│   │   ├── forms/              # Reusable form components
│   │   └── ui/                 # shadcn/ui components (TODO)
│   │
│   ├── lib/                    # Utilities and helpers
│   │   ├── supabase/           # Supabase clients
│   │   ├── utils/              # Utility functions
│   │   └── env.ts              # Environment validation
│   │
│   ├── stores/                 # Zustand state management
│   │   ├── auth-store.ts       # Authentication state
│   │   └── ui-store.ts         # UI state
│   │
│   ├── hooks/                  # Custom React hooks
│   └── types/                  # TypeScript types
│
├── .env.local                  # Environment variables (gitignored)
├── .env.local.example          # Environment template
└── package.json
```

---

## 🔐 Authentication

This app uses **Email/Password authentication only** (no Google OAuth).

### Features:
- Email/password signup and login
- Password reset via email
- Session persistence across page reloads
- Protected routes (redirects to login if not authenticated)
- Row Level Security (RLS) at database level

### Testing Authentication:

1. Visit `/login` page
2. Create account via `/signup` (placeholder form - backend integration coming soon)
3. Try accessing `/dashboard` without logging in (should redirect to login)

---

## 🎨 Design System

**Theme:** Dark theme with indigo/blue gradient backgrounds

**Colors:**
- Primary: Blue (#2b8cee)
- Background: Dark gradient (indigo-900 → blue-900)
- Accent: Indigo-600

**Typography:**
- Font: Inter (via Geist font)
- Border Radius: 8px

**Layout:**
- Sidebar navigation (left side, collapsible on mobile)
- Top navbar with user menu
- Card-based content areas

---

## 🛠️ Development Commands

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 📦 Key Features (In Progress)

### ✅ Completed:
- Project structure and architecture
- Environment configuration
- Supabase client setup (browser + server)
- Zustand state management
- Utility functions (format, calculate, cn)
- Layout components (Sidebar, Navbar, Header)
- Authentication route structure
- Protected dashboard routes
- **shadcn/ui component library (16 components installed)**

### 🔲 Coming Soon:
- Supabase database schema deployment
- Full authentication flow (login/signup/logout)
- Invoice CRUD operations
- Client management
- Payment proof upload
- PDF generation
- Dashboard analytics

---

## 🔒 Security

- **Row Level Security (RLS):** Users can only access their own data
- **Environment Variables:** All secrets stored in `.env.local` (not committed)
- **Password Requirements:** Minimum 8 characters
- **Session Management:** Secure JWT tokens in HTTP-only cookies
- **Rate Limiting:** Supabase default rate limiting on auth endpoints

---

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key | ✅ |
| `NEXT_PUBLIC_APP_NAME` | Application name | ❌ |
| `NEXT_PUBLIC_APP_URL` | Application URL (localhost for dev) | ❌ |

---

## 🧪 Testing

### Environment Check Page

Visit `/env-check` to verify your environment variables are configured correctly.

This page shows:
- All environment variables and their values (masked for security)
- Status indicators (✅ configured, ❌ missing)
- Next steps if configuration is incomplete

---

## 📚 Documentation

- **Business Requirements:** `../docs/projects/01-business-requirements.md`
- **Project Execution Plan:** `../docs/projects/02-project-execution-plan.md`
- **Technical Architecture:** `../docs/projects/03-implementation-and-technical-architecture.md`
- **Database Setup Guide:** `../docs/setup/supabase-erd-guide.md`
- **Design Assets:** `../docs/design/stitch-assets/`

---

## 🤝 Contributing

This is a personal project for now. Contributions welcome!

---

## 📄 License

Proprietary - All rights reserved.

---

**Built with ❤️ for freelancers and small business owners**
