"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { adminApi } from "@/lib/admin-api";
import type { Product } from "@/types";

type PreviewItem = {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
};

export default function AdminGalleryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    adminApi
      .getProducts()
      .then((response) => {
        if (mounted) {
          setProducts(response.data);
        }
      })
      .catch((err: any) => {
        if (mounted) {
          setError(err.message ?? "Failed to load product gallery");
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

  const galleryItems = useMemo<PreviewItem[]>(
    () =>
      products.flatMap((product) =>
        (product.images ?? [])
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((image, index) => ({
            id: `${product.id}-${image.id}-${index + 1}`,
            title: product.name,
            category: product.category?.name ?? product.occasion,
            imageUrl: image.image_url,
          })),
      ),
    [products],
  );

  return (
    <div>
      <AdminTopbar
        title="Gallery"
        subtitle="Gallery is now auto-generated from Product images."
      />

      <div className="mb-5 rounded-2xl bg-[#FFF8EF] p-4 text-sm text-[#37466a]">
        Add or edit product images in <strong>Products</strong>. Every product image will
        automatically appear in the website gallery.
      </div>

      {loading ? <p className="text-sm text-[#4f5f7f]">Loading gallery preview...</p> : null}
      {error ? (
        <p className="mb-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">{error}</p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_30px_rgba(31,42,68,0.08)]"
          >
            <div className="relative h-52 w-full">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <p className="text-sm font-bold text-[#1F2A44]">{item.title}</p>
              <p className="mt-1 text-xs text-[#57688a]">{item.category}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
