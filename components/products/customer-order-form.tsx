"use client";

import Image from "next/image";
import { useState } from "react";
import { trackWhatsAppClick } from "@/lib/track";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type CustomerOrderFormProps = {
  phoneNumber: string;
  productId?: string;
  productName: string;
  productPrice: string;
  productImage?: string;
};

type FormState = {
  customerName: string;
  phone: string;
  size: string;
  nameText: string;
  date: string;
  quantity: string;
  specialRequest: string;
};

const initialForm: FormState = {
  customerName: "",
  phone: "",
  size: "",
  nameText: "",
  date: "",
  quantity: "1",
  specialRequest: "",
};

export function CustomerOrderForm({
  phoneNumber,
  productId,
  productName,
  productPrice,
  productImage,
}: CustomerOrderFormProps) {
  const [form, setForm] = useState<FormState>(initialForm);

  const onChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hi, I’m interested in this product:

Product: ${productName}
Price: ${productPrice}
Customer Name: ${form.customerName}
Phone: ${form.phone}
Size: ${form.size}
Name/Text: ${form.nameText}
Date: ${form.date}
Photo: I will send here
Quantity: ${form.quantity}
Special Request: ${form.specialRequest}

Can you help me place this order?`;

    const link = buildWhatsAppLink(phoneNumber, message);
    trackWhatsAppClick({
      source: "product-order-form",
      productId: productId ?? null,
      productName,
      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
    });
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="customer-order-form" className="rounded-[2rem] bg-white p-5 shadow-[0_14px_34px_rgba(31,42,68,0.1)] md:p-7">
      <h2 className="text-2xl font-heading text-[#1F2A44] sm:text-3xl">Customer Order Form</h2>
      <p className="mt-2 text-sm text-[#4d5d7d]">
        Fill this form and continue your order directly on WhatsApp.
      </p>

      {productImage ? (
        <div className="mt-5 overflow-hidden rounded-3xl border border-[#f0e5da]">
          <div className="relative h-44 w-full sm:h-56">
            <Image src={productImage} alt={productName} fill className="object-cover" />
          </div>
        </div>
      ) : null}

      <div className="mt-4 rounded-2xl bg-[#FFF8EF] p-4 text-sm text-[#2f3d5a]">
        <p>
          <span className="font-bold">Product:</span> {productName}
        </p>
        <p className="mt-1">
          <span className="font-bold">Price:</span> {productPrice}
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-4 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Customer Name
            <input
              required
              value={form.customerName}
              onChange={(e) => onChange("customerName", e.target.value)}
              className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Phone Number
            <input
              required
              value={form.phone}
              onChange={(e) => onChange("phone", e.target.value)}
              className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
            Size
            <input
              value={form.size}
              onChange={(e) => onChange("size", e.target.value)}
              placeholder="A5 / A4 / A3"
              className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
            />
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
        </div>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Name / Text
          <input
            value={form.nameText}
            onChange={(e) => onChange("nameText", e.target.value)}
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Date
          <input
            value={form.date}
            onChange={(e) => onChange("date", e.target.value)}
            placeholder="e.g. 25/05/2026"
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
          Special Request
          <textarea
            rows={3}
            value={form.specialRequest}
            onChange={(e) => onChange("specialRequest", e.target.value)}
            className="rounded-2xl border border-[#D9E4F6] px-4 py-3 outline-none focus:border-[#F75C9C]"
          />
        </label>

        <button
          type="submit"
          className="mt-2 w-full rounded-2xl bg-[#25D366] px-6 py-3 text-base font-bold text-white"
        >
          Order via WhatsApp
        </button>
      </form>
    </section>
  );
}
