# Database Migrations

This directory contains SQL migration files for the Invoice Generator App database.

## Running Migrations

### Option 1: Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of the migration file
4. Paste and run in the SQL Editor
5. Verify the results

### Option 2: Supabase CLI

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Run migration
supabase db push docs/database/001-invoice-indexes.sql
```

## Migration Files

| File | Description | Date |
|------|-------------|------|
| `001-invoice-indexes.sql` | Indexes for invoice table optimization | Feb 2026 |

## Verifying Migrations

After running a migration, verify it was successful:

```sql
-- Check indexes on invoices table
SELECT indexname, indexdef 
FROM pg_indexes 
WHERE tablename = 'invoices' 
ORDER BY indexname;

-- Check RLS policies
SELECT policyname, cmd, qual 
FROM pg_policies 
WHERE tablename = 'invoices';
```

## Rollback

Each migration file includes rollback instructions at the bottom. Use with caution.

## Performance Testing

After applying indexes, test query performance:

```sql
EXPLAIN ANALYZE
SELECT * FROM invoices
WHERE user_id = 'your-user-id'
ORDER BY created_at DESC
LIMIT 20;
```

Expected: Should use Index Scan instead of Seq Scan.
