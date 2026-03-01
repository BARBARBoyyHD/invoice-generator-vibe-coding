## 1. Supabase Database Setup

- [x] 1.1 Open Supabase project dashboard and navigate to SQL Editor
- [x] 1.2 Copy SQL schema script from `docs/setup/supabase-erd-guide.md`
- [x] 1.3 Run SQL script to create all 6 tables (users, clients, invoices, transactions, receipts, audit_logs)
- [x] 1.4 Verify all tables created successfully in Table Editor
- [x] 1.5 Verify RLS policies are enabled on all tables
- [x] 1.6 Verify triggers are created for auto-updating timestamps and invoice calculations
- [x] 1.7 Verify views are created (dashboard_revenue, monthly_revenue, top_clients)
- [x] 1.8 Verify `payments` storage bucket exists with RLS policies

---

## 2. Environment Configuration

- [x] 2.1 Create `.env.local.example` file with template variables
- [x] 2.2 Create `.env.local` file with actual Supabase credentials
- [x] 2.3 Add `NEXT_PUBLIC_SUPABASE_URL` from Supabase project settings
- [x] 2.4 Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase API settings
- [x] 2.5 Add `NEXT_PUBLIC_APP_NAME` and `NEXT_PUBLIC_APP_URL` variables
- [x] 2.6 Verify environment variables are accessible in the application

---

## 3. Project Structure Setup

- [x] 3.1 Create directory structure in `app/src/`: components/, lib/, stores/, hooks/, types/
- [x] 3.2 Create `app/src/components/ui/` directory (for shadcn/ui)
- [x] 3.3 Create `app/src/components/forms/` directory
- [x] 3.4 Create `app/src/components/layout/` directory
- [x] 3.5 Create `app/src/lib/supabase/` directory
- [x] 3.6 Create `app/src/lib/api/` directory
- [x] 3.7 Create `app/src/lib/utils/` directory
- [x] 3.8 Create `app/src/lib/validations/` directory
- [x] 3.9 Create `app/src/stores/` directory
- [x] 3.10 Create `app/src/hooks/` directory
- [x] 3.11 Create `app/src/types/` directory

---

## 4. TypeScript Configuration

- [x] 4.1 Install Supabase CLI: `npm install -g supabase`
- [x] 4.2 Generate TypeScript types: `npx supabase gen types typescript --project-id <id> > src/types/database.ts`
- [x] 4.3 Verify `database.ts` types are generated correctly
- [x] 4.4 Update `tsconfig.json` with path aliases: `@/*` pointing to `./src/*`
- [x] 4.5 Verify path aliases work by testing an import

---

## 5. Supabase Client Implementation

- [x] 5.1 Install Supabase SSR package: `npm install @supabase/supabase-js @supabase/ssr`
- [x] 5.2 Create `lib/supabase/client.ts` with browser client using `createBrowserClient`
- [x] 5.3 Create `lib/supabase/server.ts` with server client using `createServerClient` and cookie management
- [x] 5.4 Test browser client by importing in a client component
- [x] 5.5 Test server client by importing in a server component

---

## 6. Authentication Route Structure

- [x] 6.1 Create `(auth)` route group directory: `app/src/app/(auth)/`
- [x] 6.2 Create `login/page.tsx` with placeholder login page
- [x] 6.3 Create `signup/page.tsx` with placeholder signup page
- [x] 6.4 Create `reset-password/page.tsx` with placeholder password reset page
- [x] 6.5 Create `(auth)/layout.tsx` with centered card layout for auth pages
- [x] 6.6 Create `(dashboard)` route group directory: `app/src/app/(dashboard)/`
- [x] 6.7 Create `dashboard/page.tsx` with placeholder dashboard page
- [x] 6.8 Create `(dashboard)/layout.tsx` with authentication protection

---

## 7. Authentication Protection Implementation

- [x] 7.1 Implement session check in `(dashboard)/layout.tsx` using server client
- [x] 7.2 Add redirect to `/login` if no session exists
- [x] 7.3 Add redirect to `/dashboard` if already authenticated and visiting auth pages
- [x] 7.4 Test unauthenticated access to `/dashboard` redirects to `/login`
- [x] 7.5 Test authenticated access to `/login` redirects to `/dashboard`

---

## 8. Zustand Store Implementation

- [x] 8.1 Install Zustand: `npm install zustand`
- [x] 8.2 Create `stores/auth-store.ts` with user state, session state, and auth actions
- [x] 8.3 Add `persist()` middleware to auth-store for localStorage persistence
- [x] 8.4 Create `stores/ui-store.ts` for UI state (sidebar toggle, modals, loading states)
- [x] 8.5 Test auth-store by logging in and verifying state persists across page reloads

---

## 9. Base Layout Components

- [x] 9.1 Create `components/layout/Sidebar.tsx` with placeholder navigation
- [x] 9.2 Create `components/layout/Navbar.tsx` with user menu and logout button
- [x] 9.3 Create `components/layout/Header.tsx` with page titles
- [x] 9.4 Integrate Sidebar and Navbar in `(dashboard)/layout.tsx`
- [x] 9.5 Test layout renders correctly with sidebar navigation

---

## 10. Utility Functions

- [x] 10.1 Create `lib/utils/cn.ts` with clsx + tailwind-merge utility
- [x] 10.2 Create `lib/utils/format.ts` with currency and date formatting functions
- [x] 10.3 Create `lib/utils/calculate.ts` with invoice calculation utilities
- [x] 10.4 Test utilities work correctly in components

---

## 11. Verification and Testing

- [x] 11.1 Run development server: `npm run dev`
- [x] 11.2 Test navigation to `/login` page works
- [x] 11.3 Test navigation to `/signup` page works
- [x] 11.4 Test unauthenticated access to `/dashboard` redirects to login
- [x] 11.5 Test Supabase client can connect to database
- [x] 11.6 Test Zustand store state persists across page reloads
- [x] 11.7 Verify no console errors in browser DevTools
- [x] 11.8 Verify TypeScript compilation succeeds with no errors

---

## 12. Documentation Updates

- [x] 12.1 Update `app/README.md` with setup instructions
- [x] 12.2 Add environment variable setup guide to README
- [x] 12.3 Add Supabase setup instructions to README
- [x] 12.4 Document the project structure in README
- [x] 12.5 Add development commands (dev, build, start, lint)
