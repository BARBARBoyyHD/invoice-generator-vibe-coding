import { createBrowserClient } from '@supabase/ssr'
import { Database } from '@/types/database'

/**
 * Create a Supabase client for use in browser/client components
 * 
 * This client uses the anon key and respects Row Level Security (RLS) policies.
 * It should be used in:
 * - Client components ('use client')
 * - Event handlers
 * - useEffect hooks
 * - Browser-side data fetching
 * 
 * @example
 * ```typescript
 * // In a client component
 * 'use client'
 * import { createClient } from '@/lib/supabase/client'
 * 
 * const supabase = createClient()
 * const { data, error } = await supabase.from('invoices').select('*')
 * ```
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
