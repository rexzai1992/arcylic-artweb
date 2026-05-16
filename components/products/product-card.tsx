import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image =
    product.images?.find((img) => img.is_main)?.image_url ?? product.images?.[0]?.image_url;

  return (
    <article className="gift-card hover-lift group p-4">
      <div className="relative overflow-hidden rounded-2xl">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            width={700}
            height={560}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-56 items-center justify-center bg-[#EEF8FF] text-[#63708f]">
            No image
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#FFD166] px-3 py-1 text-xs font-bold text-[#1F2A44] shadow-[0_8px_14px_rgba(255,209,102,0.4)]">
          {product.occasion}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-[#1F2A44]">{product.name}</h3>
      <p className="mt-1 text-sm text-[#4f5f7f]">{product.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-extrabold text-[#F75C9C]">{product.price_label}</span>
        <span className="rounded-full bg-[#EEF8FF] px-3 py-1 text-xs font-semibold text-[#35507f]">
          {product.category?.name ?? product.occasion}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link
          href={`/products/${product.slug}`}
          className="hover-bounce rounded-2xl border border-[#D5E2F5] px-3 py-2 text-center text-sm font-bold text-[#1F2A44] hover:bg-[#EEF8FF]"
        >
          View Details
        </Link>
        <Link
          href={`/products/${product.slug}#customer-order-form`}
          className="hover-bounce rounded-2xl bg-[#25D366] px-3 py-2 text-center text-sm font-bold text-white"
        >
          Order via WhatsApp
        </Link>
      </div>
    </article>
  );
}
