const SUPABASE_URL = "https://oxswbtrmwdooduiwsmru.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_hNj76E9hgvPkjrOU4vamoA_3oCa5jDn";

const isSupabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.length > 40 &&
  window.supabase;

window.supabaseClient = isSupabaseConfigured
  ? window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    )
  : null;
  