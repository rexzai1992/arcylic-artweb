export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
};

export const hasSupabase =
  Boolean(env.supabaseUrl) && Boolean(env.supabaseAnonKey);

export const hasSupabaseAdmin =
  hasSupabase && Boolean(env.supabaseServiceRoleKey);
