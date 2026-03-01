import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Database } from '@/types/database'

/**
 * Create a Supabase client for use in server components and server actions
 * 
 * This client manages cookies for session persistence and should be used in:
 * - Server Components
 * - API Routes (Route Handlers)
 * - Server Actions
 * - Middleware (with slight modifications)
 * 
 * @example
 * ```typescript
 * // In a server component
 * import { createClient } from '@/lib/supabase/server'
 * 
 * const supabase = await createClient()
 * const { data: { user } } = await supabase.auth.getUser()
 * ```
 * 
 * @example
 * ```typescript
 * // In an API route
 * import { createClient } from '@/lib/supabase/server'
 * import { NextRequest } from 'next/server'
 * 
 * export async function GET(request: NextRequest) {
 *   const supabase = await createClient()
 *   const { data, error } = await supabase.from('invoices').select('*')
 *   return Response.json({ data, error })
 * }
 * ```
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        /**
         * Get all cookies from the request
         */
        getAll() {
          return cookieStore.getAll()
        },
        /**
         * Set cookies in the response
         * This is crucial for maintaining auth sessions
         */
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        },
      },
    }
  )
}
