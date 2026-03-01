-- =====================================================
-- Add deleted_at column to clients table
-- =====================================================
-- This migration adds soft delete support to the clients table
-- by adding a deleted_at timestamp column.
--
-- Run this in Supabase SQL Editor
-- =====================================================

-- Add deleted_at column if it doesn't exist
ALTER TABLE clients 
ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE;

-- Add index for faster filtering of soft-deleted records
CREATE INDEX IF NOT EXISTS idx_clients_deleted_at 
ON clients(deleted_at);

-- Set default value for existing records (they are not deleted)
UPDATE clients 
SET deleted_at = NULL 
WHERE deleted_at IS NULL;

-- Add comment for documentation
COMMENT ON COLUMN clients.deleted_at IS 'Timestamp when client was soft-deleted. NULL means active.';

-- Verify the column was added
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'clients' 
  AND column_name = 'deleted_at';

-- =====================================================
-- Usage in Application
-- =====================================================
-- To soft delete a client:
-- UPDATE clients SET deleted_at = NOW() WHERE id = '...';
--
-- To restore a deleted client:
-- UPDATE clients SET deleted_at = NULL WHERE id = '...';
--
-- To permanently delete a client:
-- DELETE FROM clients WHERE id = '...';
--
-- To query only active clients:
-- SELECT * FROM clients WHERE deleted_at IS NULL;
-- =====================================================
