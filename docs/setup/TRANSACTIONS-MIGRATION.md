# Transaction Management - Database Migration

This migration creates the `transactions` table for payment tracking in the Invoice Generator App.

## Purpose

Enable freelancers to:
- Record payments received against invoices
- Track payment methods (bank transfer, PayPal, Wise, cash, etc.)
- Maintain payment history and audit trails
- View paid amounts and remaining balances

## Migration SQL

Copy and paste the entire SQL below into **Supabase Dashboard → SQL Editor** and click **Run**.

```sql
-- ============================================================================
-- Transaction Management Migration
-- ============================================================================
-- This migration creates the transactions table for payment tracking
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/YOUR_PROJECT/sql

-- ----------------------------------------------------------------------------
-- 1. Create transactions table
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_method TEXT,
  payment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  reference_number TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. Add indexes for performance
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_transactions_invoice_id ON transactions(invoice_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_payment_date ON transactions(payment_date);

-- ----------------------------------------------------------------------------
-- 3. Enable Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 4. Create RLS policies
-- Users can only access their own transactions
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 5. Add payment tracking columns to invoices table (if they don't exist)
-- ----------------------------------------------------------------------------
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS amount_paid DECIMAL(12,2) DEFAULT 0;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS balance_due DECIMAL(12,2);

-- Update existing invoices to set balance_due = total
UPDATE invoices SET balance_due = total WHERE balance_due IS NULL;

-- ----------------------------------------------------------------------------
-- 6. Add comments for documentation
-- ----------------------------------------------------------------------------
COMMENT ON TABLE transactions IS 'Payment transactions linked to invoices';
COMMENT ON COLUMN transactions.payment_method IS 'Payment method: bank_transfer, paypal, wise, cash, check, credit_card, other';

-- ============================================================================
-- Migration Complete
-- ============================================================================
-- Verify the migration:
-- SELECT * FROM transactions LIMIT 1;
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'transactions';
```

## What This Migration Does

### 1. Creates `transactions` Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `invoice_id` | UUID | Foreign key to invoices (CASCADE DELETE) |
| `user_id` | UUID | Foreign key to users (CASCADE DELETE) |
| `amount` | DECIMAL(12,2) | Payment amount |
| `payment_method` | TEXT | Payment method used |
| `payment_date` | TIMESTAMPTZ | When payment was received |
| `reference_number` | TEXT | Optional reference (TXN ID, check #, etc.) |
| `notes` | TEXT | Optional notes |
| `created_at` | TIMESTAMPTZ | Record creation timestamp |

### 2. Adds Indexes

- `invoice_id` - Fast lookup by invoice
- `user_id` - Fast lookup by user
- `payment_date` - Fast date-based queries

### 3. Enables Security

- Row Level Security (RLS) enabled
- Users can only view/modify their own transactions
- Authenticated via Supabase Auth

### 4. Updates Invoices Table

Adds columns for payment tracking:
- `amount_paid` - Total payments received
- `balance_due` - Remaining amount

## Supported Payment Methods

The application supports these payment methods:

- `bank_transfer` - Bank Transfer
- `paypal` - PayPal
- `wise` - Wise (formerly TransferWise)
- `cash` - Cash Payment
- `check` - Check/Cheque
- `credit_card` - Credit Card
- `other` - Other Payment Method

## Verification

After running the migration, verify it worked:

```sql
-- Check table exists
SELECT table_name FROM information_schema.tables 
WHERE table_name = 'transactions';

-- Check columns
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'transactions' 
ORDER BY ordinal_position;

-- Check RLS policies
SELECT policyname, cmd, qual 
FROM pg_policies 
WHERE tablename = 'transactions';

-- Check indexes
SELECT indexname, indexdef 
FROM pg_indexes 
WHERE tablename = 'transactions';
```

## Rollback (If Needed)

If you need to undo this migration:

```sql
-- Drop RLS policies
DROP POLICY IF EXISTS "Users can view own transactions" ON transactions;
DROP POLICY IF EXISTS "Users can insert own transactions" ON transactions;
DROP POLICY IF EXISTS "Users can update own transactions" ON transactions;
DROP POLICY IF EXISTS "Users can delete own transactions" ON transactions;

-- Drop indexes
DROP INDEX IF EXISTS idx_transactions_invoice_id;
DROP INDEX IF EXISTS idx_transactions_user_id;
DROP INDEX IF EXISTS idx_transactions_payment_date;

-- Drop table
DROP TABLE IF EXISTS transactions;

-- Remove invoice columns (optional - be careful with existing data)
-- ALTER TABLE invoices DROP COLUMN IF EXISTS amount_paid;
-- ALTER TABLE invoices DROP COLUMN IF EXISTS balance_due;
```

## Next Steps

After running the migration:

1. ✅ Restart your development server
2. ✅ Navigate to `/invoices/[invoice-id]` to see payment history
3. ✅ Navigate to `/transactions` to see all transactions
4. ✅ Click "Record Payment" to add your first transaction

## Troubleshooting

### Error: "relation 'transactions' does not exist"
- The migration didn't run successfully
- Re-run the SQL in Supabase SQL Editor

### Error: "column transactions.deleted_at does not exist"
- This was fixed in the code - make sure you have the latest version
- The app no longer uses soft delete for transactions

### Transactions not appearing
- Check browser console for errors
- Verify RLS policies are correct
- Ensure you're authenticated

## Support

If you encounter issues:
1. Check the Supabase logs: Dashboard → Logs
2. Verify your database schema matches the expected structure
3. Ensure your app has the latest code changes

---

**Migration Version:** 1.0  
**Created:** February 2026  
**Database:** PostgreSQL 15 (Supabase)
