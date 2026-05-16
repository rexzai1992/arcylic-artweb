"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/types";

type FeaturedCarouselProps = {
  products: Product[];
};

export function FeaturedCarousel({ products }: FeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!products.length) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [products.length]);

  useEffect(() => {
    const track = trackRef.current;
    const activeCard = cardRefs.current[activeIndex];
    if (track && activeCard) {
      const targetLeft =
        activeCard.offsetLeft - (track.clientWidth - activeCard.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % products.length);

  const dots = useMemo(
    () =>
      products.map((product, idx) => (
        <button
          key={product.id}
          type="button"
          aria-label={`Go to ${product.name}`}
          onClick={() => setActiveIndex(idx)}
          className={`h-2.5 w-2.5 rounded-full transition ${
            idx === activeIndex ? "bg-[#F75C9C] w-7" : "bg-[#C7D5ED]"
          }`}
        />
      )),
    [products, activeIndex],
  );

  if (!products.length) {
    return null;
  }

  return (
    <div className="relative">
      <div className="mb-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={goPrev}
          className="hover-bounce inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1F2A44] shadow-md sm:h-10 sm:w-10"
          aria-label="Previous products"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="hover-bounce inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F75C9C] text-white shadow-md sm:h-10 sm:w-10"
          aria-label="Next products"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-none"
      >
        {products.map((product, index) => {
          const image =
            product.images?.find((img) => img.is_main)?.image_url ??
            product.images?.[0]?.image_url;
          return (
            <div
              key={product.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="gift-card hover-lift group min-w-[88%] snap-start p-3 sm:min-w-[46%] sm:p-4 lg:min-w-[31%]"
            >
              <div className="relative overflow-hidden rounded-2xl">
                {image ? (
                  <Image
                    src={image}
                    alt={product.name}
                    width={600}
                    height={430}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-[#EFF6FF] text-[#6B7896]">
                    No image
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-[#FFD166] px-3 py-1 text-xs font-bold text-[#1F2A44]">
                  {product.occasion}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1F2A44] sm:text-lg">{product.name}</h3>
              <p className="mt-1 max-h-[2.9rem] overflow-hidden text-sm text-[#495776]">{product.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3FA] px-3 py-1 text-sm font-bold text-[#F75C9C]">
                  <Heart size={14} /> {product.price_label}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="hover-bounce rounded-2xl border border-[#CFE0F8] px-3 py-2 text-center text-xs font-bold text-[#1F2A44] hover:bg-[#EFF6FF] sm:text-sm"
                >
                  View Details
                </Link>
                <Link
                  href={`/products/${product.slug}#customer-order-form`}
                  className="hover-bounce rounded-2xl bg-[#25D366] px-3 py-2 text-center text-xs font-bold text-white hover:brightness-95 sm:text-sm"
                >
                  Order via WhatsApp
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex justify-center gap-1.5">{dots}</div>
    </div>
  );
}
