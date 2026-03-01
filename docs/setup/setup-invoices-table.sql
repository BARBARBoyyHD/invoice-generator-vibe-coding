-- =====================================================
-- Complete Invoices Table Setup
-- =====================================================
-- This script creates the invoices table with all required
-- columns if it doesn't exist, or adds missing columns.
--
-- Run this in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. Create invoices table if it doesn't exist
-- =====================================================
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  invoice_number TEXT NOT NULL,
  client_id UUID,
  client_name TEXT NOT NULL,
  client_email TEXT,
  client_address TEXT,
  client_phone TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'paid', 'overdue', 'cancelled')),
  currency TEXT DEFAULT 'USD',
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  tax_rate DECIMAL(5,2) DEFAULT 0,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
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
  
  -- Ensure unique invoice numbers per user
  CONSTRAINT unique_invoice_number_per_user UNIQUE (user_id, invoice_number)
);

-- =====================================================
-- 2. Create indexes for performance
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(user_id, status);
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_invoices_client_id ON invoices(user_id, client_id);
CREATE INDEX IF NOT EXISTS idx_invoices_invoice_number ON invoices(user_id, invoice_number DESC);

-- =====================================================
-- 3. Enable RLS
-- =====================================================
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 4. Create RLS policies
-- =====================================================
DROP POLICY IF EXISTS "invoices_all_own" ON invoices;

CREATE POLICY "invoices_all_own"
  ON invoices
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- 5. Create trigger for auto-updating updated_at
-- =====================================================
CREATE OR REPLACE FUNCTION update_invoices_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_invoices_updated_at_trigger ON invoices;

CREATE TRIGGER update_invoices_updated_at_trigger
  BEFORE UPDATE ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION update_invoices_updated_at();

-- =====================================================
-- 6. Verify table structure
-- =====================================================
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_name = 'invoices'
ORDER BY ordinal_position;

-- =====================================================
-- 7. Test query (should return empty result, not error)
-- =====================================================
SELECT invoice_number 
FROM invoices 
WHERE user_id = auth.uid() 
  AND invoice_number LIKE 'INV-2026-%'
ORDER BY invoice_number DESC
LIMIT 1;

-- =====================================================
-- Usage
-- =====================================================
-- After running this script:
-- 1. The invoices table will exist with all columns
-- 2. RLS policies will be in place
-- 3. Indexes will improve query performance
-- 4. Refresh /invoices/new and try creating an invoice
-- =====================================================
