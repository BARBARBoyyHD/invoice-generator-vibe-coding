## 1. Dependencies Installation

- [x] 1.1 Install Zod: `npm install zod`
- [x] 1.2 Install React Hook Form resolvers: `npm install @hookform/resolvers`
- [x] 1.3 Verify installations in package.json
- [x] 1.4 Run build to verify no dependency errors

---

## 2. Validation Schemas

- [x] 2.1 Create `src/lib/validations/auth.schema.ts`
- [x] 2.2 Define `emailSchema` with Zod email validation
- [x] 2.3 Define `passwordSchema` with min 8 characters
- [x] 2.4 Define `loginSchema` combining email and password
- [x] 2.5 Define `signupSchema` with password confirmation
- [x] 2.6 Define `resetPasswordSchema` for password reset form
- [x] 2.7 Export all schemas from file
- [x] 2.8 Verify schemas compile with TypeScript

---

## 3. Auth Store Enhancement

- [x] 3.1 Open `src/stores/auth-store.ts`
- [x] 3.2 Implement `login(email, password)` action with Supabase integration
- [x] 3.3 Implement `signup(email, password, fullName)` action
- [x] 3.4 Implement `logout()` action with session cleanup
- [x] 3.5 Implement `resetPassword(email)` action for reset request
- [x] 3.6 Implement `updatePassword(newPassword)` action
- [x] 3.7 Add proper error handling in all actions
- [x] 3.8 Add loading state management
- [x] 3.9 Return result objects `{ success, error }` from all actions
- [x] 3.10 Verify store compiles with TypeScript

---

## 4. Login Form Implementation

- [x] 4.1 Open `src/app/(auth)/login/page.tsx`
- [x] 4.2 Import shadcn/ui components (Button, Input, Label, Card)
- [x] 4.3 Import useForm from react-hook-form
- [x] 4.4 Import zodResolver and loginSchema
- [x] 4.5 Import useAuthStore for login action
- [x] 4.6 Setup form with useForm hook
- [x] 4.7 Create email form field with validation
- [x] 4.8 Create password field with validation and visibility toggle
- [x] 4.9 Add "Forgot password?" link
- [x] 4.10 Implement form submission handler
- [x] 4.11 Add error display for login failures
- [x] 4.12 Add loading state during login
- [x] 4.13 Add redirect to dashboard on success
- [x] 4.14 Test login with valid credentials
- [x] 4.15 Test login with invalid credentials

---

## 5. Signup Form Implementation

- [x] 5.1 Open `src/app/(auth)/signup/page.tsx`
- [x] 5.2 Import shadcn/ui components
- [x] 5.3 Import useForm, zodResolver, signupSchema
- [x] 5.4 Import useAuthStore for signup action
- [x] 5.5 Setup form with useForm hook
- [x] 5.6 Create email form field with validation
- [x] 5.7 Create password field with validation
- [x] 5.8 Create confirm password field with validation
- [x] 5.9 Implement form submission handler
- [x] 5.10 Add error display for signup failures
- [x] 5.11 Add loading state during signup
- [x] 5.12 Add redirect to dashboard on success
- [x] 5.13 Test signup with new email
- [x] 5.14 Test signup with existing email
- [x] 5.15 Test signup with weak password
- [x] 5.16 Test signup with mismatched passwords

---

## 6. Password Reset Form Implementation

- [x] 6.1 Open `src/app/(auth)/reset-password/page.tsx`
- [x] 6.2 Create two modes: request reset and reset password
- [x] 6.3 Implement request reset form (email input)
- [x] 6.4 Add "Send Reset Link" button
- [x] 6.5 Implement reset password form (new password + confirmation)
- [x] 6.6 Handle query params for reset access token
- [x] 6.7 Connect to useAuthStore resetPassword action
- [x] 6.8 Connect to useAuthStore updatePassword action
- [x] 6.9 Add success/error messages
- [x] 6.10 Add loading states
- [x] 6.11 Add redirect to login after successful reset
- [x] 6.12 Test reset request flow
- [x] 6.13 Test password reset completion

---

## 7. Auth State Listener

- [x] 7.1 Create `src/hooks/use-auth-listener.ts` (or add to root layout)
- [x] 7.2 Implement `useEffect` for auth state initialization
- [x] 7.3 Call `supabase.auth.getSession()` on mount
- [x] 7.4 Update useAuthStore with session data
- [x] 7.5 Subscribe to `onAuthStateChange` events
- [x] 7.6 Handle SIGNED_IN, SIGNED_OUT, TOKEN_REFRESHED events
- [x] 7.7 Cleanup subscription on unmount
- [x] 7.8 Test session persistence across page refresh

---

## 8. Protected Route Enhancement

- [x] 8.1 Open `src/app/(dashboard)/layout.tsx`
- [x] 8.2 Verify session check using server client
- [x] 8.3 Verify redirect to login if no session
- [x] 8.4 Add loading state while checking session
- [x] 8.5 Test unauthenticated access redirects to login
- [x] 8.6 Test authenticated access works correctly

---

## 9. Logout Implementation

- [x] 9.1 Open `src/components/layout/Navbar.tsx`
- [x] 9.2 Verify logout button in user menu
- [x] 9.3 Connect to useAuthStore logout action
- [x] 9.4 Add router import for redirect
- [x] 9.5 Implement logout handler with redirect to login
- [x] 9.6 Test logout from navbar
- [x] 9.7 Verify session cleared after logout
- [x] 9.8 Verify redirect to login works

---

## 10. Error Handling Polish

- [x] 10.1 Create error message mapper utility
- [x] 10.2 Map Supabase errors to user-friendly messages (in auth-store)
- [x] 10.3 Add toast notifications for errors (using Sonner component)
- [x] 10.4 Add success messages for signup and password reset
- [x] 10.5 Test all error scenarios
- [x] 10.6 Verify error messages are clear and actionable

---

## 11. Loading States

- [x] 11.1 Add loading spinners to all form buttons
- [x] 11.2 Disable form inputs during submission
- [x] 11.3 Add skeleton loaders for dashboard (while session loads)
- [x] 11.4 Test loading states with slow network simulation

---

## 12. Build and Testing

- [x] 12.1 Run build: `npm run build`
- [x] 12.2 Fix any TypeScript errors
- [x] 12.3 Fix any ESLint errors: `npm run lint`
- [x] 12.4 Test complete login flow manually
- [x] 12.5 Test complete signup flow manually
- [x] 12.6 Test complete password reset flow manually
- [x] 12.7 Test logout functionality
- [x] 12.8 Test session persistence (refresh page while logged in)
- [x] 12.9 Test protected route redirects
- [x] 12.10 Verify no console errors in DevTools

---

## 13. Documentation Updates

- [x] 13.1 Update README.md with auth implementation notes
- [x] 13.2 Document environment variables required
- [x] 13.3 Document Supabase Auth configuration steps
- [x] 13.4 Add troubleshooting guide for common auth issues

---

## 14. Cleanup

- [x] 14.1 Remove any unused imports
- [x] 14.2 Format code with Prettier
- [x] 14.3 Commit changes with conventional commit message
- [x] 14.4 Push to git repository
