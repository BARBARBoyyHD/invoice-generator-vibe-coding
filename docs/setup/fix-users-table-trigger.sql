-- =====================================================
-- FIX: Auto-create user in public.users table (V2)
-- =====================================================
-- This script creates a trigger that automatically creates
-- a record in the public.users table when a new user signs up
-- via Supabase Auth.
--
-- Run this in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. Ensure the users table exists
-- =====================================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  company_name TEXT,
  address TEXT,
  phone TEXT,
  tax_id TEXT,
  currency TEXT DEFAULT 'USD',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 2. Drop existing trigger and function (if they exist)
-- =====================================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;

-- =====================================================
-- 3. Create function to handle new user creation
-- =====================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert into public.users with the auth user's ID and email
  INSERT INTO public.users (id, email, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.created_at, NOW()),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE 
  SET email = EXCLUDED.email,
      updated_at = NOW();
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the signup
    RAISE LOG 'Error in handle_new_user: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 4. Create trigger on auth.users
-- =====================================================
-- Note: We use AFTER INSERT to ensure auth user is fully created first
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- 5. Create RLS policies for users table
-- =====================================================
-- Drop existing policies
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.users;
DROP POLICY IF EXISTS "Enable select for users based on id" ON public.users;
DROP POLICY IF EXISTS "Enable update for users based on id" ON public.users;

-- Create policies
CREATE POLICY "Enable insert for authenticated users only"
  ON public.users
  FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Enable select for users based on id"
  ON public.users
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Enable update for users based on id"
  ON public.users
  FOR UPDATE
  USING (auth.uid() = id);

-- =====================================================
-- 6. Migration: Create user records for existing users
-- =====================================================
-- This creates user records for anyone who already signed up
-- but doesn't have a record in the public.users table
DO $$
BEGIN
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
END $$;

-- =====================================================
-- 7. Verification Queries
-- =====================================================
-- Check if trigger exists
SELECT 
  trigger_name,
  event_manipulation,
  event_object_table
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';

-- Check if function exists
SELECT 
  routine_name,
  routine_type
FROM information_schema.routines
WHERE routine_name = 'handle_new_user';

-- Check users count
SELECT COUNT(*) as user_count FROM public.users;

-- =====================================================
-- USAGE
-- =====================================================
-- After running this script:
-- 1. New users who sign up will automatically have a record created in public.users
-- 2. Existing users without records will be migrated
-- 3. The clients table foreign key constraint will now work
--
-- To test:
-- 1. Sign up a new user (or use existing user)
-- 2. Check public.users table: SELECT * FROM public.users;
-- 3. Try creating a client - it should work now!
-- =====================================================
