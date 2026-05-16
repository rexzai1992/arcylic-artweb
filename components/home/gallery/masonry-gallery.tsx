"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { GalleryImage } from "@/types";

type MasonryGalleryProps = {
  images: GalleryImage[];
  limit?: number;
};

export function MasonryGallery({ images, limit }: MasonryGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ["All", ...new Set(images.map((image) => image.category))],
    [images],
  );

  const filtered = useMemo(() => {
    const byCategory =
      activeCategory === "All"
        ? images
        : images.filter((image) => image.category === activeCategory);
    return limit ? byCategory.slice(0, limit) : byCategory;
  }, [activeCategory, images, limit]);

  const activeImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none sm:flex-wrap sm:overflow-visible">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`hover-bounce shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
              activeCategory === category
                ? "bg-[#F75C9C] text-white"
                : "bg-white text-[#1F2A44]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((image, idx) => (
          <motion.button
            layout
            type="button"
            key={image.id}
            onClick={() => setLightboxIndex(idx)}
            className="group relative mb-4 block w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_12px_30px_rgba(31,42,68,0.15)]"
            whileHover={{ y: -6 }}
          >
            <Image
              src={image.image_url}
              alt={image.title}
              width={700}
              height={900}
              className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-black/55 p-4 text-left text-white">
              <p className="text-sm font-bold">{image.title}</p>
              <p className="text-xs text-white/85">{image.category}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/85 p-3 sm:p-4"
          >
            <div className="mx-auto flex h-full max-w-5xl items-center justify-center">
              <button
                type="button"
                aria-label="Close preview"
                className="hover-bounce absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} />
              </button>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex((current) =>
                    current !== null
                      ? (current - 1 + filtered.length) % filtered.length
                      : 0,
                  )
                }
                className="hover-bounce absolute left-2 rounded-full bg-white/15 p-2 text-white sm:left-4"
              >
                <ChevronLeft size={20} />
              </button>
              <motion.div
                initial={{ scale: 0.92, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Image
                  src={activeImage.image_url}
                  alt={activeImage.title}
                  width={1200}
                  height={1200}
                  className="max-h-[88vh] w-auto rounded-2xl object-contain sm:max-h-[90vh] sm:rounded-3xl"
                />
              </motion.div>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((current) =>
                    current !== null ? (current + 1) % filtered.length : 0,
                  )
                }
                className="hover-bounce absolute right-2 rounded-full bg-white/15 p-2 text-white sm:right-4"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
