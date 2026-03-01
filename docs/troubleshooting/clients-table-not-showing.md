# Clients Management - Troubleshooting Guide

## Issue: Clients Table Not Showing Data

If you can see data in the `clients` table but nothing shows on `/clients` page, follow these steps:

---

## Step 1: Check Browser Console

1. Open your browser's Developer Tools (F12 or Ctrl+Shift+J / Cmd+Option+J)
2. Go to the **Console** tab
3. Refresh the `/clients` page
4. Look for the log message:

```
ClientList state: {
  clients: 0,
  isLoading: false,
  error: null,
  currentPage: 1,
  totalClients: 0,
  totalPages: 0
}
```

**What to check:**
- If `clients: 0` but you have data in Supabase → Continue to Step 2
- If `error: "some message"` → The error message will tell you what's wrong
- If `isLoading: true` forever → There's a fetch issue

---

## Step 2: Verify User ID Match

The most common issue is that the `user_id` in the `clients` table doesn't match your authenticated user ID.

### Run This SQL Query in Supabase SQL Editor:

```sql
-- Check your user ID
SELECT id, email FROM auth.users;

-- Check clients and their user_id
SELECT id, name, user_id, created_at FROM clients;

-- Check if user_id in clients matches auth user
SELECT 
  c.id as client_id,
  c.name as client_name,
  c.user_id as client_user_id,
  au.id as auth_user_id,
  au.email as auth_user_email,
  CASE WHEN c.user_id = au.id THEN '✓ MATCH' ELSE '✗ MISMATCH' END as status
FROM clients c
CROSS JOIN auth.users au;
```

### If You See "MISMATCH":

Run this fix:

```sql
-- Update all clients to use the correct user_id
UPDATE clients c
SET user_id = (SELECT id FROM auth.users LIMIT 1)
WHERE user_id IS NULL OR user_id NOT IN (SELECT id FROM auth.users);
```

---

## Step 3: Check RLS Policies

Row Level Security (RLS) might be blocking reads.

### Run This SQL Query:

```sql
-- Check if RLS is enabled on clients table
SELECT 
  tablename,
  rowsecurity
FROM pg_tables
WHERE tablename = 'clients';

-- Check existing policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'clients';
```

### Expected Result:

You should see policies like:
- `clients_all_own` - FOR ALL USING (auth.uid() = user_id)

### If No Policies Exist:

Run this to create them:

```sql
-- Enable RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

-- Create policy (replace existing if needed)
DROP POLICY IF EXISTS "clients_all_own" ON clients;

CREATE POLICY "clients_all_own"
  ON clients
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

---

## Step 4: Test the Server Action Directly

Add this temporary debug code to see what the server action returns:

### In `app/src/components/clients/client-list.tsx`:

```typescript
// Add this temporary debug effect
useEffect(() => {
  const debugFetch = async () => {
    console.log('=== DEBUG: Fetching clients ===')
    try {
      const { getClientsAction } = await import('@/actions/clients')
      const result = await getClientsAction(1, 20, '')
      console.log('Server action result:', result)
    } catch (error) {
      console.error('Server action error:', error)
    }
  }
  
  debugFetch()
}, [])
```

### Expected Result:

```json
{
  "success": true,
  "data": {
    "clients": [...],
    "total": 5
  },
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 5
  }
}
```

### If You Get Error:

The error message will tell you what's wrong:
- `"Authentication required"` → You're not logged in
- `"Failed to fetch clients"` → Database connection issue
- Empty clients array → RLS is blocking or user_id mismatch

---

## Step 5: Verify User Exists in public.users

The foreign key constraint requires users to exist in `public.users` table.

### Run This SQL Query:

```sql
-- Check if your user exists in public.users
SELECT 
  au.id as auth_id,
  au.email as auth_email,
  pu.id as public_user_id,
  pu.email as public_user_email,
  CASE WHEN pu.id IS NOT NULL THEN '✓ EXISTS' ELSE '✗ MISSING' END as status
FROM auth.users au
LEFT JOIN public.users pu ON au.id = pu.id;
```

### If Status Shows "MISSING":

Run the fix from `docs/setup/fix-users-table-trigger.sql`:

```sql
-- Create user records for existing users
INSERT INTO public.users (id, email, created_at, updated_at)
SELECT 
  au.id,
  au.email,
  au.created_at,
  NOW()
FROM auth.users au
WHERE NOT EXISTS (
  SELECT 1 FROM public.users pu WHERE pu.id = au.id
);
```

---

## Step 6: Check for Soft Deletes

The query filters out soft-deleted clients (`deleted_at IS NULL`).

### Run This SQL Query:

```sql
-- Check if clients are soft-deleted
SELECT 
  id,
  name,
  deleted_at,
  CASE WHEN deleted_at IS NULL THEN 'Active' ELSE 'Deleted' END as status
FROM clients;
```

### If All Clients Show "Deleted":

Either:
1. Undelete them: `UPDATE clients SET deleted_at = NULL;`
2. Or create new clients

---

## Step 7: Verify Database Schema

Make sure the `clients` table has all required columns.

### Run This SQL Query:

```sql
-- Check columns in clients table
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_name = 'clients'
ORDER BY ordinal_position;
```

### Expected Columns:

| Column | Type | Nullable |
|--------|------|----------|
| id | uuid | NO |
| user_id | uuid | NO |
| name | text | NO |
| email | text | YES |
| phone | text | YES |
| company | text | YES |
| address | text | YES |
| tax_id | text | YES |
| notes | text | YES |
| created_at | timestamp | YES |
| updated_at | timestamp | YES |
| deleted_at | timestamp | YES |

### If Columns Are Missing:

Add them:

```sql
-- Add missing columns
ALTER TABLE clients ADD COLUMN IF NOT EXISTS company TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS tax_id TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE clients ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE;
```

---

## Quick Fix Script

If you want to fix everything at once, run this comprehensive fix:

```sql
-- =====================================================
-- COMPREHENSIVE CLIENTS TABLE FIX
-- =====================================================

-- 1. Ensure user exists in public.users
INSERT INTO public.users (id, email, created_at, updated_at)
SELECT au.id, au.email, au.created_at, NOW()
FROM auth.users au
WHERE NOT EXISTS (SELECT 1 FROM public.users pu WHERE pu.id = au.id);

-- 2. Fix client user_id to match current user
UPDATE clients c
SET user_id = (SELECT id FROM auth.users LIMIT 1)
WHERE user_id IS NULL OR user_id NOT IN (SELECT id FROM auth.users);

-- 3. Enable RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS policy
DROP POLICY IF EXISTS "clients_all_own" ON clients;
CREATE POLICY "clients_all_own"
  ON clients
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 5. Verify
SELECT 
  c.id,
  c.name,
  c.user_id,
  au.email as owner_email,
  CASE WHEN c.user_id = au.id THEN '✓ OK' ELSE '✗ FIX NEEDED' END as status
FROM clients c
CROSS JOIN auth.users au;
```

---

## Still Not Working?

### Check Supabase Logs:

1. Go to Supabase Dashboard
2. Click **Logs** in left sidebar
3. Filter by time range (last 15 minutes)
4. Look for errors related to:
   - `clients` table
   - Foreign key violations
   - RLS policy violations

### Common Error Messages:

| Error | Cause | Fix |
|-------|-------|-----|
| `invalid foreign key` | user_id doesn't exist in users | Run Step 5 |
| `new row violates row-level security policy` | RLS blocking insert | Run Step 3 |
| `relation "clients" does not exist` | Table not created | Run schema setup |
| `Authentication required` | Not logged in | Log in first |

### Get Help:

Share these details:
1. Browser console output (Step 1)
2. User ID match query result (Step 2)
3. Supabase error logs
4. Your Supabase schema (clients table structure)

---

## Success Criteria

You'll know it's working when:
- ✅ `/clients` page loads without errors
- ✅ Client list shows your clients
- ✅ "Add Client" button opens the dialog
- ✅ Creating a client succeeds with "Client created successfully!" toast
- ✅ New client appears in the list immediately

---

*Last Updated: 2026-02-25*
*Document Location: `docs/troubleshooting/clients-table-not-showing.md`*
