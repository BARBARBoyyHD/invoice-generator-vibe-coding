## Context

**Current State:**
- Next.js 16 project scaffolded in `app/` folder with default template
- Supabase project exists with `payments` bucket created
- Database schema defined in documentation but NOT implemented
- No environment variables configured
- No project structure (components, stores, hooks, lib)
- No authentication system
- No Supabase client configuration

**Constraints:**
- Next.js 15/16 App Router with Server Components
- Supabase free tier limits (500MB DB, 1GB storage, 50K MAU)
- Email/password authentication only (NO Google OAuth)
- Must support both personal use and commercial distribution
- Security-first approach with RLS at database level

**Stakeholders:**
- Primary user: Freelancer/CEO building for personal use + product sale
- End users: Freelancers and small business owners
- Future developers: Must maintain DRY principles and type safety

## Goals / Non-Goals

**Goals:**
1. Complete Supabase database setup with all 6 tables, RLS policies, triggers, and views
2. Configure environment variables for local development and production
3. Establish project folder structure following Next.js App Router conventions
4. Implement dual Supabase client setup (browser + server)
5. Create authentication protection system for dashboard routes
6. Set up TypeScript type generation from Supabase schema
7. Create reusable form component patterns
8. Enable layout-level auth protection (middleware optional)

**Non-Goals:**
1. Building actual login/signup UI pages (Phase A - shadcn/ui integration)
2. Dashboard implementation (Phase D - momentum building)
3. Design system refinement with Stitch tokens (Phase C - polish)
4. Invoice, Client, or Payment Proof features (future changes)
5. PDF generation implementation (future change)
6. Testing setup (Playwright/Jest configuration for later)

## Decisions

### Decision 1: Project Structure - Monorepo-Style

**Decision:** Keep Next.js app in `app/` subfolder, not project root.

**Rationale:**
- Separates application code from documentation (`docs/`) and specs (`openspec/`)
- Allows for potential future expansion (mobile app, landing page, etc.)
- Clear separation of concerns

**Structure:**
```
invoice-generator-app-vibe-coding/
├── app/                    # Next.js application
│   ├── src/
│   │   ├── app/           # App Router
│   │   ├── components/
│   │   ├── lib/
│   │   ├── stores/
│   │   ├── hooks/
│   │   └── types/
│   └── package.json
├── docs/                   # Documentation
├── openspec/              # OpenSpec changes
└── QWEN.md
```

**Alternatives Considered:**
- Move everything to root: Rejected - would mix app code with docs/specs
- Use Turborepo: Overkill for single-app project

---

### Decision 2: Supabase Client Strategy - Dual Client Pattern

**Decision:** Implement two Supabase clients:
1. **Browser Client** (`lib/supabase/client.ts`): For client components, uses anon key
2. **Server Client** (`lib/supabase/server.ts`): For Server Components and API routes, uses cookies

**Rationale:**
- Browser client: Simple, works with client components, RLS handles security
- Server client: Enables Server Components to fetch data server-side, better performance
- Separation allows proper auth context propagation

**Implementation:**
```typescript
// lib/supabase/client.ts - Browser client
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// lib/supabase/server.ts - Server client
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/cookies'

export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) { cookiesToSet.forEach(({ name, value }) => cookieStore.set(name, value)) },
      },
    }
  )
}
```

**Alternatives Considered:**
- Single client everywhere: Rejected - doesn't work well with Server Components
- Service role key for server: Rejected - security risk, RLS should always be enforced

---

### Decision 3: Authentication Protection - Layout-First Approach

**Decision:** Use layout-level auth protection in `(dashboard)/layout.tsx` instead of middleware.

**Rationale:**
- Simpler to implement and debug
- Works naturally with Server Components
- Can add middleware later if needed (e.g., for token refresh)
- Next.js 15 middleware has some edge cases with auth cookies

**Implementation:**
```typescript
// app/src/app/(dashboard)/layout.tsx
export default async function DashboardLayout({ children }) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    redirect('/login')
  }
  
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1">{children}</main>
    </div>
  )
}
```

**Route Structure:**
```
app/src/app/
├── (auth)/                    # Public auth routes
│   ├── login/
│   ├── signup/
│   └── reset-password/
├── (dashboard)/               # Protected routes
│   ├── dashboard/
│   ├── invoices/
│   ├── clients/
│   ├── transactions/
│   └── settings/
└── layout.tsx                 # Root layout
```

**Alternatives Considered:**
- Middleware-first: Rejected for now - more complex, can add later if needed
- Per-page auth checks: Rejected - violates DRY, error-prone

---

### Decision 4: Database Setup - SQL Script Approach

**Decision:** Use SQL script in Supabase SQL Editor (not migrations or ORM).

**Rationale:**
- Supabase SQL Editor is purpose-built for this
- No additional dependencies (Drizzle, Prisma, etc.)
- Full control over RLS policies, triggers, views
- Matches the documented schema exactly
- Easy to version control (single SQL file in `docs/setup/`)

**Implementation:**
- Run complete SQL script from `docs/setup/supabase-erd-guide.md`
- Script creates: 6 tables, indexes, RLS policies, triggers, views
- Store script in version control for reproducibility

**Alternatives Considered:**
- Supabase Migrations: Rejected - adds complexity, not needed for solo project
- Drizzle ORM: Rejected - raw SQL gives more control over RLS/triggers
- Prisma: Rejected - doesn't support Supabase-specific features well

---

### Decision 5: Environment Variables - Standard Next.js Pattern

**Decision:** Use `.env.local` with standard Next.js environment variable naming.

**Variables:**
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# App
NEXT_PUBLIC_APP_NAME="Invoice Generator"
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Rationale:**
- `NEXT_PUBLIC_` prefix required for client-side access
- Standard Next.js convention
- Works with Vercel deployment (env vars in dashboard)

**Alternatives Considered:**
- Separate `.env.development` and `.env.production`: Rejected - overkill for MVP
- Use Next.js config file: Rejected - secrets shouldn't be in config

---

### Decision 6: TypeScript Types - Supabase Type Generation

**Decision:** Generate TypeScript types from Supabase schema using `supabase gen types`.

**Rationale:**
- Single source of truth (database schema)
- Auto-updates when schema changes
- No manual type maintenance
- Full type safety across entire app

**Implementation:**
```bash
npx supabase gen types typescript --project-id xxx > src/types/database.ts
```

**Usage:**
```typescript
import { Database } from '@/types/database'

type Invoice = Database['public']['Tables']['invoices']['Row']
type InsertInvoice = Database['public']['Tables']['invoices']['Insert']
```

**Alternatives Considered:**
- Manual type definitions: Rejected - drift from schema, maintenance burden
- Zod schemas only: Rejected - need database types for query results

---

### Decision 7: State Management - Zustand for Auth + Forms

**Decision:** Use Zustand for auth state and form state (as per project config).

**Stores to Create:**
1. `auth-store.ts`: User session, profile, auth actions
2. `invoice-form-store.ts`: Invoice form state (for later)
3. `ui-store.ts`: UI state (sidebar toggle, modals, etc.)

**Rationale:**
- Config specifies Zustand for all state management
- Simpler than Redux, no providers needed
- Works well with Server Components (client state stays client)
- `persist()` middleware for localStorage

**Implementation:**
```typescript
// stores/auth-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  user: User | null
  session: Session | null
  isLoading: boolean
  login: (email, password) => Promise<void>
  logout: () => Promise<void>
  // ...
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      session: null,
      isLoading: false,
      login: async (email, password) => { /* ... */ },
      logout: async () => { /* ... */ },
    }),
    { name: 'auth-storage' }
  )
)
```

**Alternatives Considered:**
- React Context: Rejected - Zustand is simpler, better DevTools
- Redux Toolkit: Rejected - overkill for this use case
- Jotai/Recoil: Rejected - Zustand has better persist support

---

### Decision 8: Package Manager - npm (Not pnpm)

**Decision:** Use npm (not pnpm as originally specified in config.yaml).

**Rationale:**
- Current project uses npm (package-lock.json exists)
- No strong reason to switch for solo project
- pnpm advantages (disk space, speed) less relevant for single project

**Note:** Update `config.yaml` to reflect npm instead of pnpm.

---

## Risks / Trade-offs

### Risk 1: Layout-First Auth May Cause Flash of Unauthenticated Content

**Risk:** Users might see a flash of content before redirect to login.

**Mitigation:**
- Use Next.js `loading.tsx` for skeleton screens
- Consider adding middleware later if flash is unacceptable
- Test on slow connections

---

### Risk 2: Dual Client Pattern Adds Complexity

**Risk:** Maintaining two client implementations could cause confusion.

**Mitigation:**
- Clear naming: `client.ts` (browser) vs `server.ts` (server)
- Document usage in each file
- Add TypeScript types to enforce correct usage

---

### Risk 3: SQL Script Approach Lacks Migration History

**Risk:** No versioned migration history for database changes.

**Mitigation:**
- Version control the SQL script in `docs/setup/`
- Add comments with version/date for major changes
- Consider Supabase migrations for future changes if team grows

---

### Risk 4: Zustand Store Structure May Need Refactoring

**Risk:** Initial store structure might not match actual usage patterns.

**Mitigation:**
- Start minimal (auth-store, ui-store only)
- Add stores as features are built
- Refactor when patterns emerge (not before)

---

### Risk 5: Next.js 15/16 Breaking Changes

**Risk:** App Router and Server Components are still evolving.

**Mitigation:**
- Follow Next.js 15 migration guide
- Use stable APIs only
- Pin Next.js version in package.json (no `^` or `~`)

---

## Migration Plan

### Phase B.1: Supabase Database Setup
1. Open Supabase SQL Editor
2. Run SQL script from `docs/setup/supabase-erd-guide.md`
3. Verify all 6 tables created
4. Verify RLS policies enabled
5. Verify `payments` bucket exists with policies

### Phase B.2: Environment Configuration
1. Copy `.env.local.example` to `.env.local`
2. Add Supabase URL and anon key from Supabase dashboard
3. Test connection with simple query

### Phase B.3: Project Structure
1. Create folder structure: `components/`, `lib/`, `stores/`, `hooks/`, `types/`
2. Install Supabase SSR package: `@supabase/ssr`
3. Generate TypeScript types from schema

### Phase B.4: Supabase Clients
1. Create `lib/supabase/client.ts` (browser)
2. Create `lib/supabase/server.ts` (server)
3. Test both clients work correctly

### Phase B.5: Authentication Protection
1. Create `(auth)/` route group with login/signup pages (placeholder)
2. Create `(dashboard)/` route group with layout protection
3. Test redirect to login when not authenticated

### Phase B.6: Zustand Stores
1. Create `stores/auth-store.ts`
2. Create `stores/ui-store.ts`
3. Test store persistence

### Rollback Strategy
- Delete `app/src` folder, restore from git
- Drop Supabase tables if needed: `DROP TABLE IF EXISTS ... CASCADE`
- Remove `.env.local`

## Open Questions

1. **Middleware for Token Refresh?** - Layout protection handles auth, but should we add middleware for automatic token refresh?

2. **Email Confirmation Required?** - Supabase allows optional email confirmation. Enable for production or skip for MVP?

3. **Password Complexity Rules?** - Config says "min 8 chars" but should we enforce complexity (uppercase, number, special char)?

4. **Rate Limiting Implementation?** - Config mentions "10 login attempts/hour/IP" - implement at API route level or rely on Supabase default?

5. **Audit Logging on Auth Events?** - Should login/logout be logged to `audit_logs` table? Adds security but more complexity.
