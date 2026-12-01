import { createClient } from '@supabase/supabase-js';

// Supabase is configured ONLY from environment variables.
// NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set
// in Vercel (Project Settings → Environment Variables) or .env.local.
// NEVER hard-code a key here, and NEVER use the secret / service_role key.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabaseConfigured = Boolean(url && anonKey && !anonKey.includes('PASTE_'));

export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder',
);
