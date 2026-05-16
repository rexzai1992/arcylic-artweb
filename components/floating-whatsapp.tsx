"use client";

import { MessageCircleHeart } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/track";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type FloatingWhatsAppProps = {
  enabled: boolean;
  phoneNumber: string;
  text: string;
};

export function FloatingWhatsApp({
  enabled,
  phoneNumber,
  text,
}: FloatingWhatsAppProps) {
  if (!enabled) {
    return null;
  }

  const link = buildWhatsAppLink(
    phoneNumber,
    "Hi, I want to make a custom acrylic mirror art gift.",
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      onClick={() =>
        trackWhatsAppClick({
          source: "floating-button",
          pagePath: typeof window !== "undefined" ? window.location.pathname : "",
        })
      }
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(37,211,102,0.4)] transition hover:-translate-y-1"
    >
      <MessageCircleHeart size={18} />
      <span className="hidden sm:inline">{text}</span>
    </a>
  );
}
