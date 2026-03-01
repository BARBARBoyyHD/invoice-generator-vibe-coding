-- =====================================================
-- Fix: Add Missing Columns to Invoices Table
-- =====================================================
-- This script adds columns that are used by the application
-- but might be missing from your database schema.
--
-- Run this in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. Add missing client columns to invoices table
-- =====================================================
ALTER TABLE invoices 
ADD COLUMN IF NOT EXISTS client_email TEXT,
ADD COLUMN IF NOT EXISTS client_address TEXT,
ADD COLUMN IF NOT EXISTS client_phone TEXT;

-- =====================================================
-- 2. Add down payment columns if missing
-- =====================================================
ALTER TABLE invoices 
ADD COLUMN IF NOT EXISTS use_dp_percentage BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS dp_percentage DECIMAL(5,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS dp_fixed_amount DECIMAL(12,2) DEFAULT 0;

-- =====================================================
-- 3. Add tax amount column if missing
-- =====================================================
ALTER TABLE invoices 
ADD COLUMN IF NOT EXISTS tax_amount DECIMAL(12,2) DEFAULT 0;

-- =====================================================
-- 4. Verify columns were added
-- =====================================================
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'invoices' 
  AND column_name IN (
    'client_email',
    'client_address', 
    'client_phone',
    'use_dp_percentage',
    'dp_percentage',
    'dp_fixed_amount',
    'tax_amount'
  )
ORDER BY column_name;

-- =====================================================
-- 5. Add comments for documentation
-- =====================================================
COMMENT ON COLUMN invoices.client_email IS 'Client email address';
COMMENT ON COLUMN invoices.client_address IS 'Client address';
COMMENT ON COLUMN invoices.client_phone IS 'Client phone number';
COMMENT ON COLUMN invoices.use_dp_percentage IS 'Whether down payment uses percentage (true) or fixed amount (false)';
COMMENT ON COLUMN invoices.dp_percentage IS 'Down payment percentage (e.g., 50 for 50%)';
COMMENT ON COLUMN invoices.dp_fixed_amount IS 'Down payment fixed amount';
COMMENT ON COLUMN invoices.tax_amount IS 'Calculated tax amount';

-- =====================================================
-- Usage
-- =====================================================
-- After running this script:
-- 1. Refresh the /invoices/new page
-- 2. Try creating an invoice
-- 3. It should work without column errors
-- =====================================================
