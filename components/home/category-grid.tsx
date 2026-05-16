import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

type CategoryGridProps = {
  categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {categories.map((category) => (
        <article key={category.id} className="gift-card hover-lift group p-3">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={category.image_url}
              alt={category.name}
              width={500}
              height={400}
              className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[11px] font-bold text-[#F75C9C]">
              Occasion
            </span>
          </div>
          <div className="p-2">
            <h3 className="mt-2 text-base font-bold text-[#1F2A44]">{category.name}</h3>
            <p className="mt-1 text-sm text-[#4a5a79]">{category.description}</p>
            <Link
              href={`/products?category=${category.slug}`}
              className="hover-bounce mt-3 inline-flex rounded-full bg-[#EEF8FF] px-4 py-2 text-sm font-bold text-[#1F2A44] hover:bg-[#dcefff]"
            >
              View Products
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
