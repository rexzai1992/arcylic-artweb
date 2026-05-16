import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseRouteClient } from "@/lib/supabase/route";
import { hasSupabase, hasSupabaseAdmin } from "@/lib/env";

type AdminGuardResult =
  | {
      ok: true;
      user: { id: string; email: string };
    }
  | {
      ok: false;
      response: NextResponse;
    };

export const requireAdminApiUser = async (): Promise<AdminGuardResult> => {
  if (!hasSupabase) {
    return {
      ok: true,
      user: { id: "demo-admin", email: "demo@artfulmirrors.local" },
    };
  }

  const supabase = await createSupabaseRouteClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Supabase is not configured" },
        { status: 500 },
      ),
    };
  }

  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user?.email) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  if (hasSupabaseAdmin) {
    const adminClient = createSupabaseAdminClient();
    if (adminClient) {
      const { data: adminUsers, error: adminUsersError } = await adminClient
        .from("AdminUsers")
        .select("email, role")
        .eq("email", data.user.email)
        .limit(1);
      if (adminUsersError) {
        // Allow auth users through when AdminUsers table has not been created yet.
        if (adminUsersError.code === "PGRST205") {
          return {
            ok: true,
            user: {
              id: data.user.id,
              email: data.user.email,
            },
          };
        }
        return {
          ok: false,
          response: NextResponse.json(
            { error: adminUsersError.message },
            { status: 500 },
          ),
        };
      }
      if (!adminUsers?.length) {
        return {
          ok: false,
          response: NextResponse.json(
            {
              error:
                "Forbidden: this email is not in AdminUsers. Add your auth email to AdminUsers with role admin or owner.",
            },
            { status: 403 },
          ),
        };
      }
      const role = adminUsers[0].role;
      if (!["admin", "owner"].includes(role)) {
        return {
          ok: false,
          response: NextResponse.json(
            {
              error:
                "Forbidden: AdminUsers role must be admin or owner for dashboard access.",
            },
            { status: 403 },
          ),
        };
      }
    }
  }

  return {
    ok: true,
    user: {
      id: data.user.id,
      email: data.user.email,
    },
  };
};
