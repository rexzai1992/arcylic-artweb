"use client";

import { useMemo, useState } from "react";
import { buildCustomOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import type { Category } from "@/types";

type CustomOrderFormProps = {
  phoneNumber: string;
  categories: Category[];
};

type FormState = {
  name: string;
  phone: string;
  productType: string;
  occasion: string;
  size: string;
  quantity: string;
  budget: string;
  text: string;
  preferredColor: string;
  specialRequest: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  productType: "",
  occasion: "",
  size: "",
  quantity: "1",
  budget: "",
  text: "",
  preferredColor: "",
  specialRequest: "",
};

export function CustomOrderForm({ phoneNumber, categories }: CustomOrderFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const occasionOptions = useMemo(() => categories.map((item) => item.name), [categories]);

  const onChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = buildCustomOrderMessage(form);
    const link = buildWhatsAppLink(phoneNumber, message);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-5 shadow-[0_16px_36px_rgba(31,42,68,0.12)] md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Customer Name
          <input
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            required
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Phone Number
          <input
            value={form.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            required
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Product Type
          <input
            value={form.productType}
            onChange={(e) => onChange("productType", e.target.value)}
            placeholder="Mirror board, quote art, photo gift..."
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Occasion
          <select
            value={form.occasion}
            onChange={(e) => onChange("occasion", e.target.value)}
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          >
            <option value="">Select occasion</option>
            {occasionOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Size
          <select
            value={form.size}
            onChange={(e) => onChange("size", e.target.value)}
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          >
            <option value="">Choose size</option>
            <option value="A5">A5</option>
            <option value="A4">A4</option>
            <option value="A3">A3</option>
            <option value="A2">A2</option>
            <option value="Custom">Custom</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Quantity
          <input
            type="number"
            min={1}
            value={form.quantity}
            onChange={(e) => onChange("quantity", e.target.value)}
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Budget
          <input
            value={form.budget}
            onChange={(e) => onChange("budget", e.target.value)}
            placeholder="e.g. RM100 - RM150"
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Preferred Color Theme
          <input
            value={form.preferredColor}
            onChange={(e) => onChange("preferredColor", e.target.value)}
            placeholder="Pastel pink + mint"
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>
      </div>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-[#1F2A44]">
        Text / Quote / Name / Date
        <textarea
          value={form.text}
          onChange={(e) => onChange("text", e.target.value)}
          rows={3}
          className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
        />
      </label>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-[#1F2A44]">
        Special Request
        <textarea
          value={form.specialRequest}
          onChange={(e) => onChange("specialRequest", e.target.value)}
          rows={3}
          className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
        />
      </label>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-[#1F2A44]">
        Upload Photo Preview (optional)
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) {
              setPreviewImage(null);
              return;
            }
            const url = URL.createObjectURL(file);
            setPreviewImage(url);
          }}
          className="rounded-2xl border border-dashed border-[#BFD4F1] bg-[#F9FCFF] px-4 py-3 text-sm"
        />
      </label>

      {previewImage ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewImage}
            alt="Preview"
            className="mt-3 h-36 w-36 rounded-2xl object-cover"
          />
        </>
      ) : null}

      <button
        type="submit"
        className="mt-6 w-full rounded-2xl bg-[#25D366] px-5 py-3 text-base font-bold text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5"
      >
        Send Custom Request on WhatsApp
      </button>
    </form>
  );
}
