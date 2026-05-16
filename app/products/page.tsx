import { ProductFilters } from "@/components/products/product-filters";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getCategories, getProducts } from "@/lib/data";

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-32">
        <SectionTitle
          eyebrow="Catalog"
          title="Personalized Acrylic Mirror Art Products"
          subtitle="Browse and filter products by category, occasion, and price. All orders continue through WhatsApp."
        />
        <div className="mt-8">
          <ProductFilters
            products={products}
            categories={categories}
            initialQuery={params.q ?? ""}
            initialCategory={params.category ?? ""}
          />
        </div>
      </section>
    </SiteShell>
  );
}
