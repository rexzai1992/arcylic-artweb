import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env, hasSupabase } from "@/lib/env";

export const createSupabaseServerClient = async () => {
  if (!hasSupabase) {
    return null;
  }

  const cookieStore = await cookies();
  return createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // no-op in Server Components
        }
      },
    },
  });
};

export const requireAdminSession = async () => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect("/admin/login?error=supabase_not_configured");
  }

  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect("/admin/login");
  }

  return data.user;
};
