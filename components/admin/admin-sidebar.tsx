"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/homepage", label: "Homepage Content" },
  { href: "/admin/branding", label: "Branding Settings" },
  { href: "/admin/whatsapp", label: "WhatsApp Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-3xl bg-[#1F2A44] p-5 text-white shadow-[0_14px_34px_rgba(31,42,68,0.3)]">
      <h2 className="font-heading text-2xl text-[#FFD166]">Artful Mirrors</h2>
      <p className="mt-1 text-xs text-white/75">Admin Dashboard</p>
      <nav className="mt-5 grid gap-2">
        {adminLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-2xl px-3 py-2 text-sm font-semibold transition",
              pathname === item.href
                ? "bg-[#F75C9C] text-white"
                : "text-white/90 hover:bg-white/10",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
