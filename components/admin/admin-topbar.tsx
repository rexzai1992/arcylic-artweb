"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type AdminTopbarProps = {
  title: string;
  subtitle?: string;
};

export function AdminTopbar({ title, subtitle }: AdminTopbarProps) {
  const router = useRouter();

  const onLogout = async () => {
    const client = createSupabaseBrowserClient();
    if (!client) {
      router.push("/admin/login");
      return;
    }
    await client.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4 rounded-3xl bg-white p-5 shadow-[0_12px_30px_rgba(31,42,68,0.08)]">
      <div>
        <h1 className="text-2xl font-heading text-[#1F2A44]">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-[#4b5a7a]">{subtitle}</p> : null}
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="rounded-full border border-[#F75C9C] px-4 py-2 text-sm font-bold text-[#F75C9C]"
      >
        Logout
      </button>
    </div>
  );
}
