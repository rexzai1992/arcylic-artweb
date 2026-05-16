"use client";

import { useEffect, useState } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { adminApi } from "@/lib/admin-api";

const editableKeys = [
  { key: "hero_headline", label: "Hero Headline" },
  { key: "hero_subtitle", label: "Hero Subtitle" },
  { key: "hero_background_image", label: "Hero Background Image URL" },
  { key: "hero_product_image", label: "Hero Product Image URL" },
  { key: "featured_title", label: "Featured Section Title" },
  { key: "featured_subtitle", label: "Featured Section Subtitle" },
  { key: "how_it_works", label: "How It Works Text" },
  { key: "why_choose_us", label: "Why Choose Us Text" },
  { key: "about_text", label: "About Text" },
  { key: "faq_json", label: "FAQ Questions & Answers (JSON array)" },
  { key: "contact_text", label: "Contact Text" },
  { key: "contact_email", label: "Contact Email" },
  { key: "contact_address", label: "Contact Address" },
  { key: "business_hours", label: "Business Hours" },
  { key: "footer_text", label: "Footer Text" },
];

export default function AdminHomepageContentPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminApi
      .getContent()
      .then((response) => {
        setForm(response.data);
      })
      .catch((fetchError: any) => {
        setError(fetchError.message ?? "Failed to load content");
      })
      .finally(() => setLoading(false));
  }, []);

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      await adminApi.saveContent(form);
      setMessage("Homepage content updated successfully.");
    } catch (saveError: any) {
      setError(saveError.message ?? "Failed to save content");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <AdminTopbar
        title="Homepage Content"
        subtitle="Update storefront text blocks including hero, FAQ, about, and footer."
      />

      {loading ? <p className="text-sm text-[#4b5a7a]">Loading content...</p> : null}
      {message ? (
        <p className="mb-4 rounded-2xl bg-[#ECFFF5] p-3 text-sm text-[#13754e]">{message}</p>
      ) : null}
      {error ? (
        <p className="mb-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">{error}</p>
      ) : null}

      <form
        onSubmit={onSave}
        className="space-y-4 rounded-3xl bg-white p-6 shadow-[0_12px_30px_rgba(31,42,68,0.08)]"
      >
        {editableKeys.map((item) => (
          <label key={item.key} className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            {item.label}
            <textarea
              rows={item.key === "faq_json" ? 10 : 3}
              value={form[item.key] ?? ""}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, [item.key]: e.target.value }))
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 font-mono text-sm outline-none focus:border-[#F75C9C]"
            />
          </label>
        ))}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#F75C9C] px-5 py-2 text-sm font-bold text-white disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Content"}
          </button>
        </div>
      </form>
    </div>
  );
}
