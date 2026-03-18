import { supabase } from '../lib/supabase';
import type { User } from '../types';

/**
 * Helper to create a user profile after signup.
 * Assumes a profiles table with at least: id, email, created_at.
 */
export const createUserProfile = async (user: User) => {
  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      email: user.email,
      created_at: user.created_at || new Date().toISOString(),
    });

  if (error) {
    console.error('Error creating user profile:', error);
    return { error };
  }

  return { error: null };
};
