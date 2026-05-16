"use client";

import { useEffect, useState } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import {
  ImageUploader,
  type UploadImageItem,
} from "@/components/admin/image-uploader";
import { adminApi } from "@/lib/admin-api";
import type { BrandingSettings } from "@/types";

export default function AdminBrandingPage() {
  const [form, setForm] = useState<BrandingSettings | null>(null);
  const [logo, setLogo] = useState<UploadImageItem[]>([]);
  const [favicon, setFavicon] = useState<UploadImageItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminApi
      .getBranding()
      .then((response) => {
        setForm(response.data);
        if (response.data.logo_url) {
          setLogo([
            {
              id: "logo-existing",
              url: response.data.logo_url,
              sortOrder: 1,
              isMain: true,
            },
          ]);
        }
        if (response.data.favicon_url) {
          setFavicon([
            {
              id: "favicon-existing",
              url: response.data.favicon_url,
              sortOrder: 1,
              isMain: true,
            },
          ]);
        }
      })
      .catch((fetchError: any) => setError(fetchError.message ?? "Failed to load branding"));
  }, []);

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form) {
      return;
    }
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      let logoUrl = logo[0]?.url ?? form.logo_url;
      if (logo[0]?.file) {
        const uploaded = await adminApi.uploadImage(logo[0].file, "branding-assets");
        logoUrl = uploaded.url;
      }
      let faviconUrl = favicon[0]?.url ?? form.favicon_url;
      if (favicon[0]?.file) {
        const uploaded = await adminApi.uploadImage(favicon[0].file, "branding-assets");
        faviconUrl = uploaded.url;
      }

      const payload = {
        ...form,
        logo_url: logoUrl,
        favicon_url: faviconUrl,
      };
      const response = await adminApi.saveBranding(payload);
      setForm(response.data);
      setMessage("Branding settings updated.");
    } catch (saveError: any) {
      setError(saveError.message ?? "Failed to save branding");
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return (
      <div>
        <AdminTopbar title="Branding Settings" subtitle="Loading branding..." />
      </div>
    );
  }

  return (
    <div>
      <AdminTopbar
        title="Branding Settings"
        subtitle="Update logo, colors, tagline, and social media links."
      />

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
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Brand Name
            <input
              value={form.brand_name}
              onChange={(e) => setForm((prev) => prev && { ...prev, brand_name: e.target.value })}
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Tagline
            <input
              value={form.tagline}
              onChange={(e) => setForm((prev) => prev && { ...prev, tagline: e.target.value })}
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Primary Color
            <input
              value={form.primary_color}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, primary_color: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Secondary Color
            <input
              value={form.secondary_color}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, secondary_color: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Accent Color
            <input
              value={form.accent_color}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, accent_color: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Heading Font
            <input
              value={form.font_heading}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, font_heading: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Body Font
            <input
              value={form.font_body}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, font_body: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Instagram URL
            <input
              value={form.instagram_url}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, instagram_url: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            TikTok URL
            <input
              value={form.tiktok_url}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, tiktok_url: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Facebook URL
            <input
              value={form.facebook_url}
              onChange={(e) =>
                setForm((prev) => prev && { ...prev, facebook_url: e.target.value })
              }
              className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
        </div>

        <ImageUploader label="Website Logo" images={logo} onChange={setLogo} multiple={false} />
        <ImageUploader
          label="Favicon"
          images={favicon}
          onChange={setFavicon}
          multiple={false}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#F75C9C] px-5 py-2 text-sm font-bold text-white disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Branding"}
          </button>
        </div>
      </form>
    </div>
  );
}
