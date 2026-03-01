# QWEN Code Instructions
## Invoice Generator App

---

## ⚠️ IMPORTANT: Before Starting Any Task

**ALWAYS read these files FIRST before implementing anything:**

### **1. Project Context (REQUIRED)**
```
openspec/config.yaml
```
- Contains complete tech stack
- Architecture principles
- API conventions
- Component structure
- State management patterns
- Security requirements
- Design system (Stitch patterns)

### **2. Documentation (REQUIRED)**
Check the relevant documentation based on the task:

#### **For ALL Tasks:**
```
docs/projects/01-business-requirements.md (BRD)
docs/projects/02-project-execution-plan.md (PEP)
docs/projects/03-implementation-and-technical-architecture.md (ITA)
```

#### **For UI/Frontend Tasks:**
```
docs/design/stitch-assets/
├── login-screen.png
├── dashboard-screen.png
├── create-invoice-screen.png
└── STITCH-FETCH-SUMMARY.md

docs/design/auth-design-notes.md (for auth screens)
```

#### **For Database Tasks:**
```
docs/setup/supabase-erd-guide.md
```

#### **For Authentication Tasks:**
```
docs/design/auth-design-notes.md
docs/updates/auth-update-summary.md
```

---

## 🎯 When User Uses `/opsx` Commands

### **Before Creating Any OpenSpec Artifact:**

1. **Read `openspec/config.yaml`** - Understand project context
2. **Check relevant BRD section** - Understand requirements
3. **Check relevant PEP section** - Understand timeline/sprints
4. **Check relevant ITA section** - Understand technical implementation
5. **Check Stitch designs** - Follow design patterns

### **Example Workflow:**

```
User: /opsx-new create login screen

QWEN should:
1. ✅ Read openspec/config.yaml
2. ✅ Read BRD Section 6.2 (Authentication Module)
3. ✅ Read PEP Section 7.1 (Sprint 1-2)
4. ✅ Read ITA Section 5 (Application Architecture)
5. ✅ Check docs/design/stitch-assets/login-screen.png
6. ✅ Check docs/design/auth-design-notes.md
7. THEN create the artifact
```

---

## 📋 Project Quick Reference

### **Tech Stack:**
- **Framework:** Next.js 15 (App Router, Server Components)
- **Language:** TypeScript 5.x (strict mode)
- **Styling:** Tailwind CSS 4.x
- **UI Components:** shadcn/ui (2026 version)
- **State Management:** Zustand 5.x (forms + global state)
- **Validation:** Zod 3.x
- **Backend:** Supabase (PostgreSQL 15, Auth, Storage)
- **Hosting:** Vercel

### **Design System (from Stitch):**
- **Theme:** Dark theme (indigo/blue gradient)
- **Primary Color:** Blue (#2b8cee)
- **Font:** Inter
- **Border Radius:** 8px
- **Layout:** Sidebar navigation (left side)

### **Architecture Principles:**
- **DRY:** Extract common logic into reusable components/hooks/utilities
- **Single Responsibility:** Each component/hook/function does one thing well
- **Type Safety:** TypeScript throughout, Zod for validation
- **Server-First:** Maximize Server Components, minimize client bundle
- **Centralized State:** Zustand for all form state and global state
- **Security-First:** RLS at database level, authentication required

### **API Conventions:**
- **Route Pattern:** `/api/v1/admin/{resource}/{action}/{id}`
- **Methods:** GET (list), POST (create), GET/:id (one), PUT/:id (update), DELETE/:id/delete (soft delete)
- **Response Format:** `{ success: boolean, data?: T, error?: { code, message, details }, meta?: {} }`
- **All API routes use:** `lib/api/base-handler.ts` for DRY error handling and auth checks

### **Component Structure:**
```
src/
├── components/
│   ├── ui/              # shadcn/ui (40+ reusable)
│   ├── forms/           # Reusable form patterns
│   ├── shared/          # Shared components (DataTable, etc.)
│   └── layout/          # Sidebar, Navbar, Header
├── stores/              # Zustand stores
├── hooks/               # Custom hooks
└── lib/                 # Utilities, validations, API handlers
```

### **State Management:**
- **All form state:** Zustand + React Hook Form
- **Stores location:** `src/stores/`
- **Pattern:** `create()` with `persist()` middleware

### **Authentication:**
- **Method:** Email/Password ONLY (NO Google OAuth)
- **Provider:** Supabase Auth
- **Password Requirements:** Min 8 characters
- **Features:** Login, Signup, Password Reset, Logout

---

## 🚨 Common Mistakes to Avoid

### **❌ DON'T:**
- Create new components without checking `components/ui/` first (shadcn/ui might have it)
- Use local state for forms (use Zustand instead)
- Create API routes without using `base-handler.ts`
- Forget RLS policies in database queries
- Use Google OAuth (we only support Email/Password)
- Ignore Stitch design patterns
- Create spaghetti code (follow DRY principle)

### **✅ DO:**
- Check existing components before creating new ones
- Use Zustand for all form state
- Use `base-handler.ts` for all API routes
- Always respect RLS policies
- Follow Stitch design patterns
- Extract common logic into utilities/hooks
- Type everything with TypeScript
- Validate all inputs with Zod schemas

---

## 📖 Documentation Index

| Document | Purpose | Location |
|----------|---------|----------|
| **BRD** | Business Requirements | `docs/projects/01-business-requirements.md` |
| **PEP** | Project Execution Plan | `docs/projects/02-project-execution-plan.md` |
| **ITA** | Technical Architecture | `docs/projects/03-implementation-and-technical-architecture.md` |
| **Config** | OpenSpec Project Context | `openspec/config.yaml` |
| **Design** | Stitch Design Assets | `docs/design/stitch-assets/` |
| **Auth Design** | Authentication UI/UX | `docs/design/auth-design-notes.md` |
| **Database** | Supabase ERD Guide | `docs/setup/supabase-erd-guide.md` |
| **Updates** | Change Summaries | `docs/updates/` |

---

## 🎯 Task-Specific Checklists

### **For UI Component Tasks:**
- [ ] Check `openspec/config.yaml` for design system
- [ ] Check Stitch design assets for visual reference
- [ ] Check existing shadcn/ui components
- [ ] Follow DRY principle (reuse existing components)
- [ ] Use Tailwind CSS v4 syntax
- [ ] Ensure dark theme compatibility
- [ ] Use blue (#2b8cee) as primary color

### **For Form Tasks:**
- [ ] Check `openspec/config.yaml` for state management pattern
- [ ] Use Zustand for form state
- [ ] Use React Hook Form for form handling
- [ ] Use Zod for validation
- [ ] Create reusable form components
- [ ] Follow DRY principle

### **For API Route Tasks:**
- [ ] Check `openspec/config.yaml` for API conventions
- [ ] Use `lib/api/base-handler.ts` pattern
- [ ] Follow route pattern: `/api/v1/admin/{resource}/{action}/{id}`
- [ ] Use standardized response format
- [ ] Implement proper error handling
- [ ] Require authentication (unless public)
- [ ] Respect RLS policies

### **For Database Tasks:**
- [ ] Check `docs/setup/supabase-erd-guide.md`
- [ ] Ensure RLS policies are in place
- [ ] Use Supabase client correctly
- [ ] Follow table naming conventions
- [ ] Include created_at/updated_at timestamps

### **For Authentication Tasks:**
- [ ] Check `docs/design/auth-design-notes.md`
- [ ] Use Email/Password ONLY (NO Google OAuth)
- [ ] Follow Supabase Auth patterns
- [ ] Implement password reset flow
- [ ] Use secure password requirements (min 8 chars)
- [ ] Implement rate limiting

---

## 💬 When in Doubt

**Ask the user:**
- "Should I check the BRD/PEP/ITA for this?"
- "Which Stitch design should I follow?"
- "Is there an existing component/hook/utility for this?"
- "Should this use Zustand for state management?"

**Better to ask than to implement incorrectly!**

---

## 🔄 Updating This File

If project context changes, update:
1. `openspec/config.yaml` (primary source of truth)
2. This `QWEN.md` file (quick reference)
3. Relevant documentation (BRD/PEP/ITA)

**Keep all three in sync!**

---

*Last Updated: February 2026*
*Project: Invoice Generator App*
