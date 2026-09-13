import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// When env vars are not set (local dev without CMS), the client is null
// and every data call returns a safe fallback. The public site keeps working.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;

export const isCmsConfigured = Boolean(supabase);