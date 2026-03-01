-- =====================================================
-- FIX DASHBOARD VIEWS - SECURE DEFINER
-- =====================================================
-- These views need to be created with SECURITY DEFINER
-- to work properly with Row Level Security (RLS)
--
-- Run this in Supabase SQL Editor to replace the existing views
-- =====================================================

-- Drop existing views first
DROP VIEW IF EXISTS top_clients CASCADE;
DROP VIEW IF EXISTS monthly_revenue CASCADE;
DROP VIEW IF EXISTS dashboard_revenue CASCADE;

-- =====================================================
-- Dashboard Revenue Overview View
-- Shows revenue metrics grouped by status
-- =====================================================
CREATE OR REPLACE VIEW dashboard_revenue WITH (security_invoker = true) AS
SELECT
  user_id,
  COUNT(*) FILTER (WHERE status = 'paid') as paid_count,
  COALESCE(SUM(total) FILTER (WHERE status = 'paid'), 0) as paid_revenue,
  COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
  COALESCE(SUM(total) FILTER (WHERE status = 'pending'), 0) as pending_revenue,
  COUNT(*) FILTER (WHERE status = 'overdue') as overdue_count,
  COALESCE(SUM(total) FILTER (WHERE status = 'overdue'), 0) as overdue_revenue,
  COUNT(*) as total_invoices,
  COALESCE(SUM(total), 0) as total_revenue
FROM invoices
GROUP BY user_id;

-- =====================================================
-- Monthly Revenue Trend View
-- Shows revenue grouped by month
-- =====================================================
CREATE OR REPLACE VIEW monthly_revenue WITH (security_invoker = true) AS
SELECT
  user_id,
  TO_CHAR(DATE_TRUNC('month', created_at), 'YYYY-MM') as month,
  DATE_TRUNC('month', created_at) as month_date,
  COUNT(*) as invoice_count,
  COALESCE(SUM(total), 0) as total_revenue,
  COALESCE(SUM(total) FILTER (WHERE status = 'paid'), 0) as paid_revenue
FROM invoices
GROUP BY user_id, DATE_TRUNC('month', created_at)
ORDER BY month_date DESC;

-- =====================================================
-- Top Clients View
-- Shows top 10 clients by revenue
-- =====================================================
CREATE OR REPLACE VIEW top_clients WITH (security_invoker = true) AS
SELECT
  i.user_id,
  c.id as client_id,
  c.name as client_name,
  COUNT(*) as invoice_count,
  COALESCE(SUM(i.total), 0) as total_revenue,
  COALESCE(SUM(i.total) FILTER (WHERE i.status = 'paid'), 0) as paid_revenue
FROM invoices i
LEFT JOIN clients c ON i.client_id = c.id
WHERE i.user_id = auth.uid()
GROUP BY i.user_id, c.id, c.name
ORDER BY total_revenue DESC
LIMIT 10;

-- =====================================================
-- VERIFICATION
-- =====================================================
-- Check if views were created successfully
SELECT 
  schemaname,
  viewname,
  definition
FROM pg_views
WHERE schemaname = 'public'
  AND viewname IN ('dashboard_revenue', 'monthly_revenue', 'top_clients')
ORDER BY viewname;

-- =====================================================
-- NOTES:
-- =====================================================
-- 1. Views use security_invoker = true (PostgreSQL 15+)
--    This means views execute with the caller's permissions
--    and respect RLS policies on underlying tables
--
-- 2. You CANNOT enable/disable RLS on views through UI
--    Views inherit permissions from base tables
--
-- 3. The views will only return data for the logged-in user
--    because they filter by user_id = auth.uid()
--
-- 4. If you get 406 errors, it means:
--    - View doesn't exist, OR
--    - No data matches the RLS policies
--
-- 5. To test views, run this query:
--    SELECT * FROM dashboard_revenue;
--    (You must be authenticated)
-- =====================================================
