"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/types";

type ProductImageGalleryProps = {
  images: ProductImage[];
  productName: string;
};

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images.length
    ? images
    : [
        {
          id: "fallback",
          product_id: "fallback",
          image_url:
            "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1200&q=80",
          sort_order: 1,
          is_main: true,
        },
      ];

  const activeImage = safeImages[activeIndex]?.image_url ?? safeImages[0].image_url;

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
        <Image
          src={activeImage}
          alt={productName}
          width={1000}
          height={1000}
          className="h-auto w-full rounded-2xl object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {safeImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-2xl border-2 ${
              activeIndex === index ? "border-[#F75C9C]" : "border-transparent"
            }`}
          >
            <Image
              src={image.image_url}
              alt={`${productName} preview ${index + 1}`}
              width={240}
              height={220}
              className="h-20 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
