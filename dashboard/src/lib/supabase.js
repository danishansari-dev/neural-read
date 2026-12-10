import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const isValidSupabaseConfig = /^https?:\/\//i.test(supabaseUrl) && Boolean(supabaseKey);

// Guard createClient so missing local env vars do not crash the React app at startup
export const supabase = isValidSupabaseConfig ? createClient(supabaseUrl, supabaseKey) : null;

/**
 * Initiates Google OAuth sign-in via Supabase.
 * Redirects the user to Google consent screen, then back to /vault.
 * @returns {Promise} Supabase OAuth response
 */
export const signInWithGoogle = async () => {
  if (!supabase) return { data: null, error: new Error('Supabase is not configured') };
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: 'https://neural-read-dashboard.vercel.app/vault'
    }
  });
};

/**
 * Subscribes to auth state changes (login, logout, token refresh).
 * @param {Function} callback - Called with (event, session) on every change
 * @returns {Object} Subscription object with unsubscribe method
 */
export const onAuthChange = (callback) => {
  if (!supabase) return { data: { subscription: { unsubscribe: () => {} } } };
  return supabase.auth.onAuthStateChange(callback);
};
