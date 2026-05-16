"use client";

import { useEffect, useState } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { adminApi } from "@/lib/admin-api";
import type { WhatsAppSettings } from "@/types";

export default function AdminWhatsAppSettingsPage() {
  const [form, setForm] = useState<WhatsAppSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminApi
      .getWhatsApp()
      .then((response) => setForm(response.data))
      .catch((fetchError: any) =>
        setError(fetchError.message ?? "Failed to load WhatsApp settings"),
      );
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
      const response = await adminApi.saveWhatsApp(form);
      setForm(response.data);
      setMessage("WhatsApp settings updated.");
    } catch (saveError: any) {
      setError(saveError.message ?? "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return (
      <div>
        <AdminTopbar title="WhatsApp Settings" subtitle="Loading settings..." />
      </div>
    );
  }

  return (
    <div>
      <AdminTopbar
        title="WhatsApp Settings"
        subtitle="Control WhatsApp phone number, order message templates, and floating button."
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
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          WhatsApp Phone Number
          <input
            value={form.phone_number}
            onChange={(e) => setForm((prev) => prev && { ...prev, phone_number: e.target.value })}
            className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Default Product Order Message
          <textarea
            rows={8}
            value={form.product_message_template}
            onChange={(e) =>
              setForm(
                (prev) => prev && { ...prev, product_message_template: e.target.value },
              )
            }
            className="rounded-2xl border border-[#D7E3F4] px-4 py-3 font-mono text-sm outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Default Customer Order Message
          <textarea
            rows={8}
            value={form.custom_order_message_template}
            onChange={(e) =>
              setForm(
                (prev) =>
                  prev && { ...prev, custom_order_message_template: e.target.value },
              )
            }
            className="rounded-2xl border border-[#D7E3F4] px-4 py-3 font-mono text-sm outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Floating WhatsApp Button Text
          <input
            value={form.floating_button_text}
            onChange={(e) =>
              setForm(
                (prev) => prev && { ...prev, floating_button_text: e.target.value },
              )
            }
            className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="flex items-center gap-2 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm font-semibold text-[#1F2A44]">
          <input
            type="checkbox"
            checked={form.floating_button_enabled}
            onChange={(e) =>
              setForm(
                (prev) => prev && { ...prev, floating_button_enabled: e.target.checked },
              )
            }
          />
          Enable floating WhatsApp button
        </label>

        <div className="rounded-2xl bg-[#F4F8FF] p-4 text-xs text-[#526283]">
          WhatsApp link format used by storefront:
          <br />
          <code>https://wa.me/[phone_number]?text=[encoded_message]</code>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#F75C9C] px-5 py-2 text-sm font-bold text-white disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save WhatsApp Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
