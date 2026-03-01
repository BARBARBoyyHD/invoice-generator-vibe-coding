/**
 * Environment variable validation
 * Ensures all required environment variables are present
 */

type EnvVars = {
  NEXT_PUBLIC_SUPABASE_URL: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
  NEXT_PUBLIC_APP_NAME: string;
  NEXT_PUBLIC_APP_URL: string;
};

function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function getOptionalEnvVar(name: string, defaultValue?: string): string {
  return process.env[name] || defaultValue || '';
}

/**
 * Validate and return all required environment variables
 * This should be called during application initialization
 */
export function validateEnv(): EnvVars {
  const supabaseUrl = getEnvVar('NEXT_PUBLIC_SUPABASE_URL');
  const supabaseAnonKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  const appName = getOptionalEnvVar('NEXT_PUBLIC_APP_NAME', 'Invoice Generator');
  const appUrl = getOptionalEnvVar('NEXT_PUBLIC_APP_URL', 'http://localhost:3000');

  // Validate Supabase URL format
  if (!supabaseUrl.startsWith('https://')) {
    console.warn('Warning: NEXT_PUBLIC_SUPABASE_URL should start with https://');
  }

  // Validate Supabase anon key format (basic check)
  if (supabaseAnonKey === 'your-anon-key-here' || supabaseAnonKey.length < 20) {
    console.warn('Warning: NEXT_PUBLIC_SUPABASE_ANON_KEY appears to be a placeholder value');
  }

  return {
    NEXT_PUBLIC_SUPABASE_URL: supabaseUrl,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey,
    NEXT_PUBLIC_APP_NAME: appName,
    NEXT_PUBLIC_APP_URL: appUrl,
  };
}

/**
 * Check if environment is properly configured
 * Returns true if all required vars are present, false otherwise
 */
export function isEnvConfigured(): boolean {
  try {
    validateEnv();
    return true;
  } catch {
    return false;
  }
}

/**
 * Environment configuration object
 * Use this in your components to access env vars safely
 */
export const env = {
  get supabaseUrl() {
    return validateEnv().NEXT_PUBLIC_SUPABASE_URL;
  },
  get supabaseAnonKey() {
    return validateEnv().NEXT_PUBLIC_SUPABASE_ANON_KEY;
  },
  get appName() {
    return validateEnv().NEXT_PUBLIC_APP_NAME;
  },
  get appUrl() {
    return validateEnv().NEXT_PUBLIC_APP_URL;
  },
  get isDevelopment() {
    return process.env.NODE_ENV === 'development';
  },
  get isProduction() {
    return process.env.NODE_ENV === 'production';
  },
};
