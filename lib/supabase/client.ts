"use client";

import { createBrowserClient } from "@supabase/ssr";
import { env, hasSupabase } from "@/lib/env";

export const createSupabaseBrowserClient = () => {
  if (!hasSupabase) {
    return null;
  }

  return createBrowserClient(env.supabaseUrl, env.supabaseAnonKey);
};
