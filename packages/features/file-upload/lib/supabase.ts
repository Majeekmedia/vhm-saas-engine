import { createClient } from '@supabase/supabase-js';

// Rely on initialized environment variables injected from the consuming host app.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Anon Key is missing. Storage uploads will fail.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
