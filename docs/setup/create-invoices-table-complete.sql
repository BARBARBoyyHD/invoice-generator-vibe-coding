-- =====================================================
-- COMPLETE FIX: Add ALL Missing Columns to Invoices Table
-- =====================================================
-- This adds EVERY column the application needs.
-- Run this ONCE in Supabase SQL Editor.
-- =====================================================

-- Create table if it doesn't exist with ALL columns
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  invoice_number TEXT NOT NULL,
  client_id UUID,
  client_name TEXT NOT NULL,
  client_email TEXT,
  client_address TEXT,
  client_phone TEXT,
  status TEXT DEFAULT 'draft',
  currency TEXT DEFAULT 'USD',
  subtotal DECIMAL(12,2) DEFAULT 0,
  tax_rate DECIMAL(5,2) DEFAULT 0,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) DEFAULT 0,
  items JSONB DEFAULT '[]'::jsonb,
  payment_terms TEXT,
  notes TEXT,
  invoice_date DATE,
  due_date DATE,
  use_dp_percentage BOOLEAN DEFAULT FALSE,
  dp_percentage DECIMAL(5,2) DEFAULT 0,
  dp_fixed_amount DECIMAL(12,2) DEFAULT 0,
  dp_amount DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE,
  
  CONSTRAINT unique_invoice_number_per_user UNIQUE (user_id, invoice_number)
);

-- Enable RLS
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Create policy
DROP POLICY IF EXISTS "invoices_all_own" ON invoices;
CREATE POLICY "invoices_all_own"
  ON invoices FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_invoice_number ON invoices(user_id, invoice_number DESC);

-- Verify all columns exist
SELECT column_name FROM information_schema.columns
WHERE table_name = 'invoices'
ORDER BY ordinal_position;
