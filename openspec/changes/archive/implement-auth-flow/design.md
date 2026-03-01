## Context

**Current State:**
- Foundation architecture complete (archived: 2026-02-25-foundation-architecture)
- Placeholder auth pages exist (`/login`, `/signup`, `/reset-password`) with static forms
- Auth store skeleton exists but no functional actions
- Supabase client configured (browser + server)
- Protected routes set up but no actual authentication
- shadcn/ui components available (Button, Input, Label, etc.)

**Constraints:**
- Email/password authentication only (NO Google OAuth per requirements)
- Must follow Stitch design patterns (dark theme, blue primary)
- Must use Supabase Auth (not custom auth)
- Password minimum 8 characters (Supabase default)
- Rate limiting enforced by Supabase (3 attempts per 60 seconds)
- JWT tokens in HTTP-only cookies (managed by Supabase)

**Stakeholders:**
- End users: Freelancers needing secure, simple login
- Developers: Need clean, maintainable auth implementation
- Security: RLS, rate limiting, secure password handling

## Goals / Non-Goals

**Goals:**
1. Implement functional login form with Supabase signInWithPassword
2. Implement functional signup form with Supabase signUp
3. Implement password reset flow (request → email → reset form)
4. Add Zod validation for all auth forms
5. Enhance auth-store with complete auth actions
6. Implement proper error handling and user feedback
7. Add loading states during auth operations
8. Ensure session persists across page reloads
9. Implement logout functionality with proper cleanup

**Non-Goals:**
1. Email verification flow (use Supabase default, can enable later)
2. Multi-factor authentication (MFA) - defer to Pro/Business tier
3. Social login (Google, Apple) - explicitly out of scope
4. Magic link authentication - not in requirements
5. Session management UI (device list, revoke sessions) - defer to settings page
6. Remember me checkbox - sessions persist by default (30 days)

## Decisions

### Decision 1: Form Management - React Hook Form + Zustand

**Decision:** Use React Hook Form for form state with Zod validation, integrated with Zustand auth-store for auth actions.

**Rationale:**
- React Hook Form: Minimal re-renders, excellent TypeScript support
- Zod: Schema validation, type inference, error messages
- Zustand: Centralized auth state, actions available everywhere
- Pattern matches project architecture (Zustand for all state)

**Implementation Pattern:**
```typescript
// In login form component
const { login, isLoading, error } = useAuthStore()
const form = useForm<LoginSchema>({
  resolver: zodResolver(loginSchema),
  defaultValues: { email: '', password: '' }
})

const onSubmit = async (data: LoginSchema) => {
  const result = await login(data.email, data.password)
  if (result.success) router.push('/dashboard')
}
```

**Alternatives Considered:**
- Form state in Zustand only: Rejected - React Hook Form better optimized
- Local component state: Rejected - violates centralized state pattern
- Redux Toolkit Form: Overkill, Zustand already chosen

---

### Decision 2: Validation Strategy - Zod Schemas

**Decision:** Create reusable Zod schemas in `lib/validations/auth.schema.ts` for all auth forms.

**Schemas:**
```typescript
// Email validation
const emailSchema = z.string().email('Invalid email address')

// Password validation (min 8 chars)
const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')

// Login schema
const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema
})

// Signup schema (password confirmation)
const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: passwordSchema
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})
```

**Rationale:**
- Single source of truth for validation rules
- Type inference from schemas (no duplicate types)
- Reusable across forms
- Clear error messages
- Easy to adjust requirements (e.g., password complexity)

**Alternatives Considered:**
- Inline validation: Rejected - duplicates logic, hard to maintain
- Yup validation: Rejected - Zod has better TypeScript integration
- Custom validation functions: Rejected - less declarative, harder to test

---

### Decision 3: Auth Store Pattern - Actions with Result Objects

**Decision:** Auth store actions return result objects `{ success: boolean, error?: string }` instead of throwing exceptions.

**Pattern:**
```typescript
login: async (email, password) => {
  set({ isLoading: true, error: null })
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      set({ error: error.message, isLoading: false })
      return { success: false, error: error.message }
    }
    set({ user: data.user, session: data.session, isLoading: false })
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Login failed' }
  }
}
```

**Rationale:**
- Caller decides how to handle errors (component shows toast, redirect, etc.)
- No try-catch needed in components (cleaner code)
- Consistent with API response format from proposal
- Easier to test (assert on return value)

**Alternatives Considered:**
- Throw exceptions: Rejected - forces try-catch in components
- Return Supabase response directly: Rejected - leaks implementation details
- Event emitter pattern: Overkill for simple auth flow

---

### Decision 4: Error Message Handling

**Decision:** Map Supabase error codes to user-friendly messages, never expose raw error details.

**Error Mapping:**
```typescript
const errorMessages: Record<string, string> = {
  'Invalid login credentials': 'Invalid email or password',
  'User already registered': 'An account with this email already exists',
  'Weak password': 'Password must be at least 8 characters',
  'Email not confirmed': 'Please check your email to confirm your account',
  'default': 'Something went wrong. Please try again.'
}
```

**Rationale:**
- Security: Don't reveal if email exists (prevents enumeration)
- UX: Clear, actionable error messages
- Consistency: Standardized error handling across all forms

**Alternatives Considered:**
- Show raw Supabase errors: Rejected - security risk, confusing UX
- Generic errors only: Rejected - too vague, doesn't help users

---

### Decision 5: Session Persistence Strategy

**Decision:** Rely on Supabase Auth's built-in session persistence (HTTP-only cookies), sync to Zustand store on app load.

**Implementation:**
```typescript
// In root layout or auth check
useEffect(() => {
  const initAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    useAuthStore.setState({
      user: session?.user ?? null,
      session: session ?? null,
      isLoading: false
    })
  }
  initAuth()
  
  // Listen for auth changes
  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    useAuthStore.setState({
      user: session?.user ?? null,
      session: session ?? null
    })
  })
  
  return () => subscription.unsubscribe()
}, [])
```

**Rationale:**
- Supabase handles token refresh automatically
- HTTP-only cookies are more secure than localStorage
- `onAuthStateChange` keeps store in sync
- Zustand persist as backup (survives page refresh)

**Alternatives Considered:**
- Manual token management: Rejected - error-prone, security risks
- localStorage for tokens: Rejected - XSS vulnerability
- Zustand persist only: Rejected - doesn't handle token refresh

---

### Decision 6: Protected Route Implementation

**Decision:** Keep layout-level protection from foundation, enhance with proper loading states.

**Pattern:**
```typescript
// (dashboard)/layout.tsx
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

**Rationale:**
- Server-side check prevents flash of unauthenticated content
- `redirect()` from Next.js is clean and efficient
- Works with Server Components naturally
- No client-side auth check needed for initial load

**Alternatives Considered:**
- Client-side protection only: Rejected - flash of content, less secure
- Middleware protection: Rejected - more complex, layout is sufficient
- Per-page checks: Rejected - violates DRY, error-prone

---

### Decision 7: Password Reset Flow

**Decision:** Use Supabase's built-in password reset with email links, custom reset password form.

**Flow:**
1. User enters email on `/reset-password` page
2. Call `supabase.auth.resetPasswordForEmail(email)`
3. Supabase sends email with reset link
4. User clicks link → redirected to `/reset-password?access_token=xxx`
5. User enters new password
6. Call `supabase.auth.updateUser({ password: newPassword })`
7. Redirect to `/login` with success message

**Rationale:**
- Supabase handles token generation and email templating
- Secure token with expiration (1 hour default)
- Custom reset form allows validation and error handling
- Matches industry standard flow

**Alternatives Considered:**
- Custom email flow: Rejected - complex, Supabase handles it well
- Security questions: Rejected - outdated, less secure
- SMS reset: Out of scope, adds cost

---

## Risks / Trade-offs

### Risk 1: Supabase Auth Downtime

**Risk:** If Supabase Auth service is down, users cannot login.

**Mitigation:**
- Supabase has 99.9% uptime SLA
- Implement retry logic for transient failures
- Show clear error message if auth service unavailable
- Consider caching last known session (with expiration)

---

### Risk 2: Email Delivery Issues

**Risk:** Password reset emails may not arrive (spam, typos, service issues).

**Mitigation:**
- Configure custom SMTP in Supabase for better deliverability
- Add resend email functionality
- Show clear instructions to check spam folder
- Log email send failures for debugging

---

### Risk 3: Session Hijacking

**Risk:** JWT tokens could be stolen if XSS vulnerability exists.

**Mitigation:**
- HTTP-only cookies prevent JavaScript access
- Implement Content Security Policy (CSP) headers
- Sanitize all user inputs (prevent XSS)
- Short token expiration (Supabase default: 1 hour, refresh token: 30 days)

---

### Risk 4: Brute Force Attacks

**Risk:** Attackers may attempt brute force login attacks.

**Mitigation:**
- Supabase rate limiting (3 attempts per 60 seconds)
- Add CAPTCHA after N failed attempts (future enhancement)
- Log failed login attempts for monitoring
- Consider IP-based rate limiting at API level

---

### Risk 5: Email Enumeration

**Risk:** Error messages may reveal if an email is registered.

**Mitigation:**
- Use generic error message: "Invalid email or password"
- Don't differentiate between "email not found" and "wrong password"
- Same error for both signup and login failures

---

### Risk 6: Token Refresh Failures

**Risk:** Token refresh may fail, logging out users unexpectedly.

**Mitigation:**
- Supabase handles refresh automatically
- `onAuthStateChange` listener catches refresh events
- Retry logic for network failures
- Clear error message if session expires

---

## Migration Plan

### Step 1: Install Dependencies

```bash
cd app
npm install zod @hookform/resolvers
```

### Step 2: Create Validation Schemas

Create `src/lib/validations/auth.schema.ts`:
- `loginSchema`
- `signupSchema`
- `resetPasswordSchema`
- `emailSchema`

### Step 3: Enhance Auth Store

Update `src/stores/auth-store.ts`:
- Implement `login()` action
- Implement `signup()` action
- Implement `logout()` action
- Implement `resetPassword()` action
- Implement `updatePassword()` action
- Add proper error handling

### Step 4: Implement Login Form

Update `src/app/(auth)/login/page.tsx`:
- Add React Hook Form
- Add Zod validation
- Connect to auth-store login action
- Add error display
- Add loading states

### Step 5: Implement Signup Form

Update `src/app/(auth)/signup/page.tsx`:
- Add React Hook Form
- Add Zod validation with password confirmation
- Connect to auth-store signup action
- Add error display
- Add loading states

### Step 6: Implement Password Reset

Update `src/app/(auth)/reset-password/page.tsx`:
- Create two modes: request reset / reset password
- Add email form for request
- Add password form for reset
- Handle query params for reset token
- Connect to auth-store actions

### Step 7: Add Auth State Listener

Update root layout or create auth provider:
- Initialize auth state on app load
- Listen for auth state changes
- Sync with Zustand store

### Step 8: Test All Flows

Manual testing:
- Login with valid credentials
- Login with invalid credentials
- Signup with new email
- Signup with existing email
- Password reset request
- Password reset completion
- Logout and verify redirect
- Session persistence across refresh

### Step 9: Error Handling Polish

- Add toast notifications for errors
- Add success messages (signup complete, password reset)
- Add loading spinners
- Test edge cases (network failure, slow connection)

---

## Rollback Strategy

If issues arise:

1. **Revert auth store changes:**
   ```bash
   git checkout src/stores/auth-store.ts
   ```

2. **Revert form pages:**
   ```bash
   git checkout src/app/(auth)/
   ```

3. **Remove validation schemas:**
   ```bash
   rm src/lib/validations/auth.schema.ts
   ```

4. **Uninstall dependencies:**
   ```bash
   npm uninstall zod @hookform/resolvers
   ```

5. **Restore from git:**
   ```bash
   git checkout .
   ```

---

## Open Questions

1. **Should we enable email confirmation?**
   - Supabase supports optional email verification
   - Pro: More secure, prevents fake accounts
   - Con: Adds friction to signup
   - **Decision:** Defer - enable in Supabase dashboard post-launch if needed

2. **Should we add password strength meter?**
   - Visual indicator of password strength
   - Pro: Helps users create stronger passwords
   - Con: Adds complexity, not required
   - **Decision:** Defer to future enhancement

3. **Should we add "Remember me" checkbox?**
   - Extend session duration
   - Pro: Better UX for personal devices
   - Con: Security risk on shared devices
   - **Decision:** No - 30-day default is sufficient

4. **Should we add social login later?**
   - Google OAuth option
   - Pro: Faster signup
   - Con: Adds complexity, privacy concerns
   - **Decision:** Out of scope for MVP, can add for Pro tier

5. **Should we implement rate limiting at app level?**
   - Additional layer beyond Supabase
   - Pro: More control, customizable
   - Con: Duplicates Supabase functionality
   - **Decision:** No - rely on Supabase rate limiting for MVP
