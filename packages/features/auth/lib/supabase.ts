import { createClient } from '@supabase/supabase-js';

// We rely on environment variables being injected by the consuming application
// No hardcoding

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase env variables are missing. Please ensure they are set in your application.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
