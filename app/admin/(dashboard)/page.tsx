"use client";

import { useEffect, useState } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { adminApi } from "@/lib/admin-api";
import type { DashboardStats } from "@/types";

const emptyStats: DashboardStats = {
  totalProducts: 0,
  totalCategories: 0,
  totalGalleryImages: 0,
  featuredProducts: 0,
  activeBanners: 0,
  totalWhatsAppClicks: 0,
  todayWhatsAppClicks: 0,
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>(emptyStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    adminApi
      .getStats()
      .then((data) => {
        if (mounted) {
          setStats(data);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const cards = [
    { label: "Total products", value: stats.totalProducts, color: "#F75C9C" },
    { label: "Total categories", value: stats.totalCategories, color: "#7CCBFF" },
    { label: "Total gallery images", value: stats.totalGalleryImages, color: "#9BE7C7" },
    { label: "Featured products", value: stats.featuredProducts, color: "#FFD166" },
    { label: "Active homepage banners", value: stats.activeBanners, color: "#CDB4DB" },
    { label: "WhatsApp clicks (all time)", value: stats.totalWhatsAppClicks, color: "#25D366" },
    { label: "WhatsApp clicks (today)", value: stats.todayWhatsAppClicks, color: "#1F2A44" },
  ];

  return (
    <div>
      <AdminTopbar
        title="Dashboard"
        subtitle="Quick overview of your storefront content and product catalog."
      />

      {loading ? <p className="text-sm text-[#4b5a7a]">Loading dashboard stats...</p> : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-3xl bg-white p-5 shadow-[0_12px_30px_rgba(31,42,68,0.08)]"
          >
            <p className="text-sm font-semibold text-[#4e5e7e]">{card.label}</p>
            <p className="mt-3 text-4xl font-extrabold" style={{ color: card.color }}>
              {card.value}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
