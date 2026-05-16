"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/types";
import { ProductCard } from "@/components/products/product-card";

type ProductFiltersProps = {
  products: Product[];
  categories: Category[];
  initialQuery?: string;
  initialCategory?: string;
};

type SortOption = "newest" | "popular" | "low" | "high";

export function ProductFilters({
  products,
  categories,
  initialQuery = "",
  initialCategory = "",
}: ProductFiltersProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [occasion, setOccasion] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState<SortOption>("newest");

  const occasions = useMemo(
    () => Array.from(new Set(products.map((product) => product.occasion))),
    [products],
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (query.trim()) {
      const lower = query.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(lower) ||
          product.description.toLowerCase().includes(lower) ||
          product.occasion.toLowerCase().includes(lower),
      );
    }

    if (category) {
      result = result.filter((product) => product.category?.slug === category);
    }

    if (occasion) {
      result = result.filter((product) => product.occasion === occasion);
    }

    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      result = result.filter((product) =>
        max ? product.price >= min && product.price <= max : product.price >= min,
      );
    }

    if (sort === "newest") {
      result.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    }
    if (sort === "popular") {
      result.sort((a, b) => Number(b.is_bestseller) - Number(a.is_bestseller));
    }
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }
    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, occasion, priceRange, products, query, sort]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-4 shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="rounded-2xl border border-[#D8E4F6] px-4 py-3 outline-none focus:border-[#7CCBFF]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-[#D8E4F6] px-4 py-3 outline-none focus:border-[#7CCBFF]"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="rounded-2xl border border-[#D8E4F6] px-4 py-3 outline-none focus:border-[#7CCBFF]"
          >
            <option value="">All Occasions</option>
            {occasions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="rounded-2xl border border-[#D8E4F6] px-4 py-3 outline-none focus:border-[#7CCBFF]"
          >
            <option value="all">All Prices</option>
            <option value="0-90">RM0 - RM90</option>
            <option value="91-110">RM91 - RM110</option>
            <option value="111-130">RM111 - RM130</option>
            <option value="131">RM131+</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-2xl border border-[#D8E4F6] px-4 py-3 outline-none focus:border-[#7CCBFF]"
          >
            <option value="newest">Sort: Newest</option>
            <option value="popular">Sort: Popular</option>
            <option value="low">Sort: Low Price</option>
            <option value="high">Sort: High Price</option>
          </select>
        </div>
      </div>

      <p className="text-sm font-semibold text-[#4f5f7f]">
        Showing {filteredProducts.length} product
        {filteredProducts.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!filteredProducts.length ? (
        <div className="rounded-3xl bg-white p-8 text-center text-[#4f5f7f] shadow-[0_12px_30px_rgba(31,42,68,0.08)]">
          No products found. Try changing filters.
        </div>
      ) : null}
    </div>
  );
}
