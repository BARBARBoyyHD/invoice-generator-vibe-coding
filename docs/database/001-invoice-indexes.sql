-- =====================================================
-- Invoice Management - Database Indexes Migration
-- =====================================================
-- Purpose: Improve query performance for invoice operations
-- Created: February 2026
-- Change: invoice-management-core
-- =====================================================

-- =====================================================
-- SECTION 1: Invoice Table Indexes
-- =====================================================

-- Index 1.1: user_id column
-- Purpose: Fast filtering by user ownership (RLS queries)
-- Used in: All invoice queries to ensure users only see their own data
CREATE INDEX IF NOT EXISTS idx_invoices_user_id 
ON invoices(user_id);

-- Index 1.2: status column
-- Purpose: Fast filtering by invoice status
-- Used in: Status filters, dashboard queries, overdue detection
CREATE INDEX IF NOT EXISTS idx_invoices_status 
ON invoices(status);

-- Index 1.3: created_at DESC column
-- Purpose: Fast sorting by creation date (newest first)
-- Used in: Invoice list default ordering, recent invoices
CREATE INDEX IF NOT EXISTS idx_invoices_created_at_desc 
ON invoices(created_at DESC);

-- Index 1.4: client_id column
-- Purpose: Fast filtering by client
-- Used in: Client-based filters, client detail views
CREATE INDEX IF NOT EXISTS idx_invoices_client_id 
ON invoices(client_id);

-- Index 1.5: due_date column
-- Purpose: Fast filtering and sorting by due date
-- Used in: Overdue detection, date range filters, upcoming payments
CREATE INDEX IF NOT EXISTS idx_invoices_due_date 
ON invoices(due_date);

-- =====================================================
-- SECTION 2: Composite Indexes (Optimization)
-- =====================================================

-- Index 2.1: user_id + status composite
-- Purpose: Optimize filtered queries by user and status
-- Used in: Dashboard status counts, filtered invoice lists
CREATE INDEX IF NOT EXISTS idx_invoices_user_status 
ON invoices(user_id, status);

-- Index 2.2: user_id + created_at composite
-- Purpose: Optimize user-specific sorted queries
-- Used in: User's invoice list with pagination
CREATE INDEX IF NOT EXISTS idx_invoices_user_created 
ON invoices(user_id, created_at DESC);

-- Index 2.3: user_id + due_date composite
-- Purpose: Optimize overdue detection per user
-- Used in: Overdue invoice queries, payment reminders
CREATE INDEX IF NOT EXISTS idx_invoices_user_due 
ON invoices(user_id, due_date);

-- =====================================================
-- SECTION 3: Clients Table Indexes
-- =====================================================

-- Index 3.1: user_id column (if clients table exists)
-- Purpose: Fast filtering by user ownership
-- Used in: Client list, client selection dropdown
-- Note: Uncomment if clients table is being used
-- CREATE INDEX IF NOT EXISTS idx_clients_user_id 
-- ON clients(user_id);

-- =====================================================
-- SECTION 4: Verify Indexes
-- =====================================================

-- Query to verify all indexes were created:
-- SELECT indexname, indexdef 
-- FROM pg_indexes 
-- WHERE tablename = 'invoices' 
-- ORDER BY indexname;

-- =====================================================
-- SECTION 5: RLS Policy Verification
-- =====================================================

-- Verify RLS is enabled on invoices table
-- ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Verify existing RLS policy (should already exist from auth setup)
-- This policy ensures users can only access their own data
DROP POLICY IF EXISTS "Users can only access their own invoices" ON invoices;
CREATE POLICY "Users can only access their own invoices"
ON invoices FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- SECTION 6: Performance Analysis
-- =====================================================

-- After running this migration, test query performance:
-- EXPLAIN ANALYZE
-- SELECT * FROM invoices
-- WHERE user_id = 'your-user-id'
-- ORDER BY created_at DESC
-- LIMIT 20;

-- Expected: Index Scan using idx_invoices_user_created
-- Cost should be significantly lower than Seq Scan

-- =====================================================
-- ROLLBACK (if needed)
-- =====================================================
-- To rollback these indexes, run:
-- DROP INDEX IF EXISTS idx_invoices_user_id;
-- DROP INDEX IF EXISTS idx_invoices_status;
-- DROP INDEX IF EXISTS idx_invoices_created_at_desc;
-- DROP INDEX IF EXISTS idx_invoices_client_id;
-- DROP INDEX IF EXISTS idx_invoices_due_date;
-- DROP INDEX IF EXISTS idx_invoices_user_status;
-- DROP INDEX IF EXISTS idx_invoices_user_created;
-- DROP INDEX IF EXISTS idx_invoices_user_due;
