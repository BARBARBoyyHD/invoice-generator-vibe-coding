# Authentication Design Notes
## Email/Password Only (No Google OAuth)

---

## 🎨 **Design Update**

Based on the Stitch design for the Login Screen, we're **removing** the social login options:

### **Original Stitch Design:**
- ✅ Email/Password fields
- ❌ ~~Google login button~~ (REMOVED)
- ❌ ~~Apple login button~~ (REMOVED)
- ✅ "Forgot password?" link
- ✅ "Start free trial" CTA

### **Updated Design:**

```
┌─────────────────────────────────────────┐
│          Welcome Back                    │
│   Enter your credentials to access       │
│          your account                    │
├─────────────────────────────────────────┤
│                                          │
│  Email Address                           │
│  ┌─────────────────────────────────┐    │
│  │ name@company.com                │    │
│  └─────────────────────────────────┘    │
│                                          │
│  Password                                │
│  ┌─────────────────────────────────┐    │
│  │ ••••••••••••••                  │ 👁 │
│  └─────────────────────────────────┘    │
│                    Forgot password?      │
│                                          │
│  ┌─────────────────────────────────┐    │
│  │         Sign In                 │    │
│  └─────────────────────────────────┘    │
│                                          │
│  Don't have an account?                  │
│           Start free trial               │
│                                          │
└─────────────────────────────────────────┘
```

---

## 🔧 **Implementation Notes**

### **What to Keep from Stitch Design:**
- ✅ Centered card layout
- ✅ Dark theme with blue primary (#2b8cee)
- ✅ Email input field
- ✅ Password input field with show/hide toggle
- ✅ "Forgot password?" link (positioned near password field)
- ✅ "Sign In" button (blue, prominent)
- ✅ "Start free trial" link at bottom
- ✅ Background gradient (indigo/blue)

### **What to Remove:**
- ❌ "OR CONTINUE WITH" divider
- ❌ Google login button
- ❌ Apple login button

---

## 📝 **Updated Requirements**

### **Login Page:**
- Email input (required, email validation)
- Password input (required, min 8 characters)
- Password show/hide toggle
- "Forgot password?" link (triggers password reset flow)
- "Sign In" button (submits form)
- "Start free trial" link (navigates to signup)
- Error handling (invalid credentials, network errors)
- Loading state during authentication

### **Signup Page:**
- Full name input (required)
- Email input (required, email validation, unique check)
- Password input (required, min 8 chars, complexity check)
- Confirm password input (required, must match password)
- "Create account" button
- "Already have an account? Sign in" link
- Error handling (email already exists, weak password)
- Loading state during registration

### **Password Reset Flow:**
1. **Request Reset Page**
   - Email input
   - "Send reset link" button
   - Success message ("Check your email")
   
2. **Reset Email**
   - Supabase sends password reset email
   - Email contains reset link with token
   
3. **Reset Password Page**
   - New password input (min 8 chars)
   - Confirm password input
   - "Update password" button
   - Success → redirect to login

---

## 🛡️ **Security Requirements**

| Requirement | Implementation |
|-------------|----------------|
| **Password Minimum Length** | 8 characters (enforced by Supabase Auth) |
| **Password Complexity** | Recommended: 1 uppercase, 1 lowercase, 1 number (UI validation) |
| **Rate Limiting** | Supabase default: 3 failed attempts per 60 seconds |
| **Email Confirmation** | Optional (can enable in Supabase Dashboard) |
| **Session Duration** | 30 days (configurable in Supabase) |
| **Secure Password Storage** | Supabase uses bcrypt hashing |

---

## 📁 **File Structure**

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx          # Login form (email/password only)
│   │   ├── signup/
│   │   │   └── page.tsx          # Signup form
│   │   ├── reset-password/
│   │   │   └── page.tsx          # Password reset request
│   │   └── layout.tsx            # Auth layout (centered card)
│   │
│   └── ...
│
├── components/
│   └── forms/
│       ├── login-form.tsx        # Login form component
│       ├── signup-form.tsx       # Signup form component
│       └── reset-password-form.tsx
│
└── stores/
    └── auth-store.ts             # Zustand auth state
```

---

## 🔐 **Supabase Auth Configuration**

### **Enable Email/Password:**
1. Go to Supabase Dashboard
2. Authentication → Providers
3. Enable **Email** provider
4. Configure:
   - ✅ Enable email signup
   - ✅ Enable email confirmations (optional)
   - ✅ Enable secure password hashing

### **Configure Email Templates:**
1. Authentication → Email Templates
2. Customize:
   - **Signup confirmation** email
   - **Password reset** email
   - **Email change** confirmation

### **Security Settings:**
1. Authentication → Settings
2. Configure:
   - Site URL: `https://yourdomain.com`
   - Redirect URLs: Add your production URL
   - Session duration: 30 days (default)

---

## 💻 **Code Example**

```typescript
// components/forms/login-form.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    const supabase = createClient();
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    
    // Success - redirect to dashboard
    router.push('/dashboard');
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="name@company.com"
          required
          disabled={loading}
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label htmlFor="password">Password</Label>
          <a
            href="/reset-password"
            className="text-sm text-blue-500 hover:underline"
          >
            Forgot password?
          </a>
        </div>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password"
          required
          disabled={loading}
        />
      </div>
      
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
      
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign In'}
      </Button>
      
      <p className="text-center text-sm text-gray-400">
        Don't have an account?{' '}
        <a href="/signup" className="text-blue-500 hover:underline">
          Start free trial
        </a>
      </p>
    </form>
  );
}
```

---

## ✅ **Testing Checklist**

- [ ] Signup with valid email/password works
- [ ] Login with valid credentials works
- [ ] Login with invalid credentials shows error
- [ ] Password show/hide toggle works
- [ ] "Forgot password?" link navigates correctly
- [ ] Password reset email is sent
- [ ] Password reset flow completes successfully
- [ ] Logout works and redirects to login
- [ ] Protected routes redirect to login when not authenticated
- [ ] Session persists after page refresh

---

*This document is part of the Invoice Generator App documentation*
*Location: `/docs/design/auth-design-notes.md`*
