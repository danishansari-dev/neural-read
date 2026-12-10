import { supabase } from './supabase';

export const API_URL = `${import.meta.env.VITE_BACKEND_URL || 'https://neural-read-backend-production.up.railway.app'}/api/v1`;

/**
 * Fetches all highlights from the backend API.
 * Auth header is optional while login is disabled.
 * @returns {Promise<Array>} List of highlights
 */
export async function fetchHighlights() {
  const headers = {};
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch {
      // Ignore Supabase session errors when auth is disabled
    }
  }

  const res = await fetch(`${API_URL}/highlights`, { headers });

  if (!res.ok) throw new Error('Failed to fetch highlights');
  return res.json();
}
