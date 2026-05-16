"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabaseError = useMemo(
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("error") ===
        "supabase_not_configured"
        ? "Supabase environment variables are missing. Please configure .env.local first."
        : null,
    [],
  );

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const client = createSupabaseBrowserClient();
    if (!client) {
      setError("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and keys.");
      setLoading(false);
      return;
    }

    const { error: signInError } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF8EF] px-4">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-[0_20px_50px_rgba(31,42,68,0.16)]">
        <p className="inline-flex rounded-full bg-[#FFE2EF] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#F75C9C]">
          Admin Login
        </p>
        <h1 className="mt-3 text-4xl font-heading text-[#1F2A44]">Artful Mirrors</h1>
        <p className="mt-2 text-sm text-[#4d5d7d]">
          Sign in to manage products, gallery, branding, and WhatsApp settings.
        </p>
        {supabaseError ? (
          <p className="mt-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">
            {supabaseError}
          </p>
        ) : null}
        {error ? (
          <p className="mt-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">{error}</p>
        ) : null}
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
              required
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-2xl bg-[#F75C9C] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(247,92,156,0.35)] disabled:opacity-70"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
