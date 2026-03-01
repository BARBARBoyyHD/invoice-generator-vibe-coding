/**
 * Environment check page
 * Use this to verify environment variables are configured correctly
 * Access at: http://localhost:3000/env-check
 */

import { validateEnv, isEnvConfigured } from '@/lib/env';

export default function EnvironmentCheckPage() {
  const isConfigured = isEnvConfigured();
  
  let envVars: { name: string; value: string; status: '✅' | '⚠️' | '❌' }[] = [];
  
  try {
    const vars = validateEnv();
    envVars = [
      { name: 'NEXT_PUBLIC_SUPABASE_URL', value: vars.NEXT_PUBLIC_SUPABASE_URL, status: '✅' },
      { name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', value: vars.NEXT_PUBLIC_SUPABASE_ANON_KEY.substring(0, 20) + '...', status: '✅' },
      { name: 'NEXT_PUBLIC_APP_NAME', value: vars.NEXT_PUBLIC_APP_NAME, status: '✅' },
      { name: 'NEXT_PUBLIC_APP_URL', value: vars.NEXT_PUBLIC_APP_URL, status: '✅' },
    ];
  } catch (error) {
    envVars = [
      { name: 'Environment variables', value: 'Missing or invalid', status: '❌' },
    ];
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          Environment Configuration Check
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{isConfigured ? '✅' : '❌'}</span>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {isConfigured ? 'Environment Configured' : 'Environment Not Configured'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {isConfigured 
                  ? 'All required environment variables are present' 
                  : 'Some environment variables are missing or invalid'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Variable
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {envVars.map((envVar) => (
                <tr key={envVar.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {envVar.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-mono">
                    {envVar.value}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {envVar.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Next Steps:
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• If you see ❌, update your `.env.local` file with actual values</li>
            <li>• Get your Supabase credentials from: https://app.supabase.com</li>
            <li>• Restart the dev server after changing environment variables</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
