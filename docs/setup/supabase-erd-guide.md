# Supabase Database Setup Guide
## Invoice Generator App

---

## 📋 **Overview**

This guide will help you set up the complete database schema in Supabase for the Invoice Generator App.

**Total Tables:** 6
- users (managed by Supabase Auth)
- clients
- invoices
- transactions
- receipts
- audit_logs

---

## 🚀 **Quick Start**

### **Option 1: SQL Editor (Recommended)**

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy and paste the SQL script below
5. Click **Run** (or press Ctrl+Enter)

### **Option 2: Table Editor (Manual)**

1. Go to **Table Editor** in Supabase dashboard
2. Click **New Table** for each table
3. Follow the column definitions below
4. Manually create relationships and policies

---

## 📊 **Entity Relationship Diagram (ERD)**

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         DATABASE ERD                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐                                                       │
│  │    users     │                                                       │
│  ├──────────────┤                                                       │
│  │ id (PK)      │                                                       │
│  │ email        │                                                       │
│  │ full_name    │                                                       │
│  │ company_name │                                                       │
│  │ ...          │                                                       │
│  └──────┬───────┘                                                       │
│         │ 1                                                              │
│         │                                                                │
│         │ N                 ┌──────────────┐                            │
│         └──────────────────▶│   clients    │                            │
│                             ├──────────────┤                            │
│                             │ id (PK)      │                            │
│                             │ user_id (FK) │                            │
│                             │ name         │                            │
│                             │ email        │                            │
│                             │ ...          │                            │
│                             └──────┬───────┘                            │
│                                    │ 1                                  │
│                                    │                                    │
│                                    │ N                                  │
│  ┌──────────────┐                  │         ┌──────────────┐           │
│  │   invoices   │◀─────────────────┼────────▶│ transactions │           │
│  ├──────────────┤                  │         ├──────────────┤           │
│  │ id (PK)      │                  │         │ id (PK)      │           │
│  │ user_id (FK) │                  │         │ invoice_id   │           │
│  │ client_id    │                  │         │ user_id (FK) │           │
│  │ status       │                  │         │ amount       │           │
│  │ total        │                  │         │ ...          │           │
│  │ ...          │                  │         └──────┬───────┘           │
│  └──────┬───────┘                  │                │ 1                 │
│         │ 1                        │                │                   │
│         │                          │                │ N                 │
│         │ N                        ▼         ┌──────────────┐           │
│         │                  ┌──────────────┐  │   receipts   │           │
│         └─────────────────▶│ audit_logs   │  ├──────────────┤           │
│                            ├──────────────┤  │ id (PK)      │           │
│                            │ id (PK)      │  │ transaction_ │           │
│                            │ user_id (FK) │  │ id (FK)      │           │
│                            │ action       │  │ user_id (FK) │           │
│                            │ ...          │  │ file_path    │           │
│                            └──────────────┘  │ ...          │           │
│                                              └──────────────┘           │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📝 **Complete SQL Script**

Copy and paste this entire script into Supabase SQL Editor:

```sql
-- =====================================================
-- INVOICE GENERATOR APP - COMPLETE DATABASE SETUP
-- =====================================================

-- Enable UUID extension (required for gen_random_uuid())
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABLES
-- =====================================================

-- Users table (extends Supabase Auth users)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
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

-- Clients table
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  address TEXT,
  tax_id TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  invoice_number TEXT NOT NULL,
  client_id UUID REFERENCES clients(id),
  client_name TEXT NOT NULL,
  client_email TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'paid', 'overdue', 'cancelled')),
  currency TEXT DEFAULT 'USD',
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  tax_rate DECIMAL(5,2) DEFAULT 0,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL,
  amount_paid DECIMAL(12,2) DEFAULT 0,
  balance_due DECIMAL(12,2) NOT NULL,
  payment_type TEXT DEFAULT 'full' CHECK (payment_type IN ('full', 'dp', 'milestone')),
  payment_percentage DECIMAL(5,2) DEFAULT 100,
  due_date DATE,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  terms TEXT,
  notes TEXT,
  template_id TEXT DEFAULT 'default',
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  paid_at TIMESTAMP WITH TIME ZONE,
  
  CONSTRAINT unique_invoice_number_per_user UNIQUE (user_id, invoice_number)
);

-- Transactions table (Payment Records)
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_method TEXT, -- 'bank_transfer', 'paypal', 'wise', 'cash', etc.
  payment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  reference_number TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Receipts table (Payment Proof)
CREATE TABLE IF NOT EXISTS receipts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_url TEXT,
  file_type TEXT NOT NULL, -- 'image/jpeg', 'image/png', 'application/pdf'
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit Logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL, -- 'login', 'create_invoice', 'update_invoice', etc.
  resource_type TEXT, -- 'invoice', 'client', 'transaction'
  resource_id UUID,
  old_value JSONB,
  new_value JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- INDEXES (for performance)
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_clients_user_id ON clients(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(user_id, status);
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_invoices_client_id ON invoices(user_id, client_id);
CREATE INDEX IF NOT EXISTS idx_transactions_invoice_id ON transactions(invoice_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_receipts_transaction_id ON receipts(transaction_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Users: Can only view/update own profile
CREATE POLICY "users_select_own" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "users_update_own" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Clients: Users can only access own clients
CREATE POLICY "clients_all_own" ON clients
  FOR ALL USING (auth.uid() = user_id);

-- Invoices: Users can only access own invoices
CREATE POLICY "invoices_all_own" ON invoices
  FOR ALL USING (auth.uid() = user_id);

-- Transactions: Users can only access own transactions
CREATE POLICY "transactions_all_own" ON transactions
  FOR ALL USING (auth.uid() = user_id);

-- Receipts: Users can only access own receipts
CREATE POLICY "receipts_all_own" ON receipts
  FOR ALL USING (auth.uid() = user_id);

-- Audit Logs: Users can only view own logs
CREATE POLICY "audit_logs_select_own" ON audit_logs
  FOR SELECT USING (auth.uid() = user_id);

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to users table
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to clients table
CREATE TRIGGER update_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to invoices table
CREATE TRIGGER update_invoices_updated_at
  BEFORE UPDATE ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to auto-calculate invoice totals
CREATE OR REPLACE FUNCTION calculate_invoice_totals()
RETURNS TRIGGER AS $$
BEGIN
  -- Calculate subtotal from items
  NEW.subtotal = COALESCE(
    (SELECT SUM((item->>'price')::DECIMAL * (item->>'quantity')::DECIMAL)
     FROM jsonb_array_elements(NEW.items) AS item),
    0
  );
  
  -- Calculate tax
  NEW.tax_amount = NEW.subtotal * (NEW.tax_rate / 100);
  NEW.total = NEW.subtotal + NEW.tax_amount;
  
  -- Calculate balance
  NEW.balance_due = NEW.total - NEW.amount_paid;
  
  -- Auto-update status
  IF NEW.balance_due <= 0 THEN
    NEW.status := 'paid';
    NEW.paid_at := NOW();
  ELSIF NEW.due_date < CURRENT_DATE AND NEW.balance_due > 0 THEN
    NEW.status := 'overdue';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to invoices table
CREATE TRIGGER calculate_invoice_totals_before_save
  BEFORE INSERT OR UPDATE ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION calculate_invoice_totals();

-- =====================================================
-- VIEWS (for Dashboard Analytics)
-- =====================================================

-- Dashboard Revenue Overview View
CREATE OR REPLACE VIEW dashboard_revenue AS
SELECT 
  user_id,
  COUNT(*) FILTER (WHERE status = 'paid') as paid_count,
  SUM(total) FILTER (WHERE status = 'paid') as paid_revenue,
  COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
  SUM(total) FILTER (WHERE status = 'pending') as pending_revenue,
  COUNT(*) FILTER (WHERE status = 'overdue') as overdue_count,
  SUM(total) FILTER (WHERE status = 'overdue') as overdue_revenue,
  COUNT(*) as total_invoices,
  SUM(total) as total_revenue
FROM invoices
GROUP BY user_id;

-- Monthly Revenue Trend View
CREATE OR REPLACE VIEW monthly_revenue AS
SELECT 
  user_id,
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as invoice_count,
  SUM(total) as total_revenue,
  SUM(total) FILTER (WHERE status = 'paid') as paid_revenue
FROM invoices
GROUP BY user_id, DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- Top Clients View
CREATE OR REPLACE VIEW top_clients AS
SELECT 
  i.user_id,
  c.id as client_id,
  c.name as client_name,
  COUNT(*) as invoice_count,
  SUM(i.total) as total_revenue,
  SUM(i.total) FILTER (WHERE i.status = 'paid') as paid_revenue
FROM invoices i
JOIN clients c ON i.client_id = c.id
WHERE i.user_id = auth.uid()
GROUP BY i.user_id, c.id, c.name
ORDER BY total_revenue DESC
LIMIT 10;

-- =====================================================
-- INITIAL DATA (Optional)
-- =====================================================

-- Insert a default admin user (for testing)
-- NOTE: This is optional - users will be created via Supabase Auth
-- INSERT INTO users (email, full_name, company_name, currency)
-- VALUES ('admin@example.com', 'Admin User', 'My Company', 'USD');

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Check if all tables were created
SELECT 
  tablename,
  tableowner
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('users', 'clients', 'invoices', 'transactions', 'receipts', 'audit_logs')
ORDER BY tablename;

-- Check if all RLS policies are enabled
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('users', 'clients', 'invoices', 'transactions', 'receipts', 'audit_logs')
ORDER BY tablename;

```

---

## 📋 **Table-by-Table Breakdown**

### **1. Users Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT auth.uid() | Links to Supabase Auth |
| email | TEXT | UNIQUE, NOT NULL | User email |
| full_name | TEXT | - | User's full name |
| avatar_url | TEXT | - | Profile picture URL |
| company_name | TEXT | - | Company/business name |
| address | TEXT | - | Business address |
| phone | TEXT | - | Contact phone |
| tax_id | TEXT | - | Tax identification number |
| currency | TEXT | DEFAULT 'USD' | Default currency |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

---

### **2. Clients Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique client ID |
| user_id | UUID | FK → users.id, NOT NULL | Owner user ID |
| name | TEXT | NOT NULL | Client name |
| email | TEXT | - | Client email |
| phone | TEXT | - | Client phone |
| company | TEXT | - | Client company |
| address | TEXT | - | Client address |
| tax_id | TEXT | - | Client tax ID |
| notes | TEXT | - | Additional notes |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

---

### **3. Invoices Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique invoice ID |
| user_id | UUID | FK → users.id, NOT NULL | Owner user ID |
| invoice_number | TEXT | NOT NULL, UNIQUE per user | Invoice number (e.g., INV-2026-001) |
| client_id | UUID | FK → clients.id | Linked client |
| client_name | TEXT | NOT NULL | Client name (denormalized) |
| client_email | TEXT | - | Client email |
| status | TEXT | CHECK enum | draft, pending, paid, overdue, cancelled |
| currency | TEXT | DEFAULT 'USD' | Currency code |
| subtotal | DECIMAL(12,2) | DEFAULT 0 | Subtotal before tax |
| tax_rate | DECIMAL(5,2) | DEFAULT 0 | Tax rate percentage |
| tax_amount | DECIMAL(12,2) | DEFAULT 0 | Calculated tax |
| total | DECIMAL(12,2) | NOT NULL | Total amount |
| amount_paid | DECIMAL(12,2) | DEFAULT 0 | Amount paid so far |
| balance_due | DECIMAL(12,2) | NOT NULL | Remaining balance |
| payment_type | TEXT | CHECK enum | full, dp, milestone |
| payment_percentage | DECIMAL(5,2) | DEFAULT 100 | DP percentage (e.g., 50) |
| due_date | DATE | - | Payment due date |
| items | JSONB | DEFAULT [], NOT NULL | Line items array |
| terms | TEXT | - | Payment terms |
| notes | TEXT | - | Additional notes |
| template_id | TEXT | DEFAULT 'default' | PDF template ID |
| metadata | JSONB | DEFAULT {} | Extra metadata |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |
| paid_at | TIMESTAMP | - | When invoice was paid |

---

### **4. Transactions Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique transaction ID |
| invoice_id | UUID | FK → invoices.id, NOT NULL | Linked invoice |
| user_id | UUID | FK → users.id, NOT NULL | Owner user ID |
| amount | DECIMAL(12,2) | NOT NULL | Payment amount |
| payment_method | TEXT | - | bank_transfer, paypal, wise, cash |
| payment_date | TIMESTAMP | NOT NULL | When payment was received |
| reference_number | TEXT | - | Bank reference number |
| notes | TEXT | - | Payment notes |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |

---

### **5. Receipts Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique receipt ID |
| transaction_id | UUID | FK → transactions.id, NOT NULL | Linked transaction |
| user_id | UUID | FK → users.id, NOT NULL | Owner user ID |
| file_name | TEXT | NOT NULL | Original filename |
| file_path | TEXT | NOT NULL | Supabase Storage path |
| file_url | TEXT | - | Public/download URL |
| file_type | TEXT | NOT NULL | MIME type (image/jpeg, etc.) |
| file_size | INTEGER | NOT NULL | File size in bytes |
| uploaded_at | TIMESTAMP | DEFAULT NOW() | Upload timestamp |

---

### **6. Audit Logs Table**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique log ID |
| user_id | UUID | FK → users.id, SET NULL | User who performed action |
| action | TEXT | NOT NULL | Action performed (e.g., 'create_invoice') |
| resource_type | TEXT | - | Type of resource (invoice, client, etc.) |
| resource_id | UUID | - | ID of affected resource |
| old_value | JSONB | - | Previous value (for updates) |
| new_value | JSONB | - | New value (for updates) |
| ip_address | TEXT | - | User's IP address |
| user_agent | TEXT | - | User's browser/device |
| created_at | TIMESTAMP | DEFAULT NOW() | When action occurred |

---

## 🔧 **Step-by-Step Setup Instructions**

### **Step 1: Create Supabase Project**

1. Go to [supabase.com](https://supabase.com)
2. Click **New Project**
3. Fill in:
   - **Name**: invoice-generator-app
   - **Database Password**: (save this securely!)
   - **Region**: Choose closest to your users
4. Click **Create new project**

### **Step 2: Run SQL Script**

1. Wait for project to finish provisioning (~2 minutes)
2. Click **SQL Editor** in left sidebar
3. Click **New Query**
4. Copy the entire SQL script from above
5. Paste into the editor
6. Click **Run** (or press Ctrl+Enter / Cmd+Enter)
7. Wait for all statements to execute

### **Step 3: Verify Tables**

1. Click **Table Editor** in left sidebar
2. You should see all 6 tables:
   - ✅ users
   - ✅ clients
   - ✅ invoices
   - ✅ transactions
   - ✅ receipts
   - ✅ audit_logs

### **Step 4: Verify RLS Policies**

1. Click **Authentication** → **Policies** in left sidebar
2. Select each table
3. Verify RLS policies are enabled:
   - ✅ users: users_select_own, users_update_own
   - ✅ clients: clients_all_own
   - ✅ invoices: invoices_all_own
   - ✅ transactions: transactions_all_own
   - ✅ receipts: receipts_all_own
   - ✅ audit_logs: audit_logs_select_own

### **Step 5: Create Storage Bucket (for Receipts)**

1. Click **Storage** in left sidebar
2. Click **New Bucket**
3. Fill in:
   - **Name**: receipts
   - **Public**: false (private)
   - **File size limit**: 5242880 (5MB)
4. Click **Create bucket**

### **Step 6: Set Storage Policies**

1. In Storage, click on **receipts** bucket
2. Click **Policies** tab
3. Click **New Policy**
4. Add this policy:

```sql
-- Allow users to upload to their own folder
CREATE POLICY "Users can upload to own folder"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'receipts' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow users to view their own files
CREATE POLICY "Users can view own files"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'receipts' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow users to delete their own files
CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'receipts' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
```

---

## ✅ **Verification Checklist**

After setup, verify everything is working:

- [ ] All 6 tables created
- [ ] All indexes created (check in SQL Editor: `\di`)
- [ ] All RLS policies enabled
- [ ] All triggers created
- [ ] All views created (dashboard_revenue, monthly_revenue, top_clients)
- [ ] Storage bucket 'receipts' created
- [ ] Storage policies created
- [ ] File size limit set to 5MB

---

## 🧪 **Test Queries**

Run these queries to verify your setup:

```sql
-- Check table count
SELECT COUNT(*) FROM information_schema.tables 
WHERE table_schema = 'public' AND table_type = 'BASE TABLE';
-- Expected: 6

-- Check RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
-- Expected: all tables show 'true'

-- Test inserting a client (will fail without auth - this is expected)
-- This verifies RLS is working
INSERT INTO clients (name, user_id) 
VALUES ('Test Client', '00000000-0000-0000-0000-000000000000');
-- Expected: Error (RLS policy prevents insert)
```

---

## 📚 **Next Steps**

After database setup:

1. ✅ **Set up Next.js project** with Supabase client
2. ✅ **Configure environment variables** (SUPABASE_URL, SUPABASE_ANON_KEY)
3. ✅ **Test authentication** (signup/login)
4. ✅ **Test CRUD operations** (create invoice, client, etc.)

---

## 🆘 **Troubleshooting**

### **Error: "relation already exists"**
- Tables already exist - drop them first or skip creation
- Run: `DROP TABLE IF EXISTS audit_logs, receipts, transactions, invoices, clients, users CASCADE;`

### **Error: "permission denied"**
- Make sure you're logged in as project owner
- RLS policies might be blocking - temporarily disable with: `ALTER TABLE table_name DISABLE ROW LEVEL SECURITY;`

### **Error: "function does not exist"**
- UUID extension not enabled - run: `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`

---

## 📞 **Need Help?**

- **Supabase Docs**: https://supabase.com/docs
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **RLS Guide**: https://supabase.com/docs/guides/auth/row-level-security

---

*This guide is part of the Invoice Generator App documentation*
*Location: `/docs/setup/supabase-erd-guide.md`*
