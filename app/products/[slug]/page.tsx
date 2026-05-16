import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerOrderForm } from "@/components/products/customer-order-form";
import { ProductCard } from "@/components/products/product-card";
import { ProductImageGallery } from "@/components/products/product-image-gallery";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getProductBySlug, getProducts, getSiteSettings } from "@/lib/data";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const [product, allProducts, settings] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getSiteSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const phoneNumber = settings.whatsapp.phone_number;
  const selectedImage =
    product.images?.find((image) => image.is_main)?.image_url ?? product.images?.[0]?.image_url;
  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id && item.category_id === product.category_id)
    .slice(0, 3);

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-32">
        <div className="mb-5 text-sm text-[#4e5f7f]">
          <Link href="/products" className="hover:text-[#F75C9C]">
            Products
          </Link>{" "}
          / <span>{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <ProductImageGallery images={product.images ?? []} productName={product.name} />
          <div className="rounded-[2rem] bg-white p-5 shadow-[0_14px_34px_rgba(31,42,68,0.1)] sm:p-6">
            <span className="rounded-full bg-[#EEF8FF] px-3 py-1 text-xs font-bold text-[#355280]">
              {product.occasion}
            </span>
            <h1 className="mt-3 text-2xl font-heading text-[#1F2A44] sm:text-3xl">{product.name}</h1>
            <p className="mt-2 text-2xl font-extrabold text-[#F75C9C]">{product.price_label}</p>
            <p className="mt-4 text-sm text-[#4d5d7d]">{product.description}</p>

            <div className="mt-6 grid gap-4 rounded-2xl bg-[#FFF8EF] p-4 text-sm">
              <div>
                <h3 className="font-bold text-[#1F2A44]">Available Sizes</h3>
                <p className="mt-1 text-[#4d5d7d]">{product.sizes.join(", ")}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1F2A44]">Custom Options</h3>
                <ul className="mt-1 flex flex-wrap gap-2">
                  {product.customization_options.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1F2A44]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-[#1F2A44]">Estimated Production Time</h3>
                <p className="mt-1 text-[#4d5d7d]">{product.production_time}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1F2A44]">Delivery Info</h3>
                <p className="mt-1 text-[#4d5d7d]">
                  Fast local delivery and nationwide shipping available.
                </p>
              </div>
            </div>

            <a
              href="#customer-order-form"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-[#25D366] px-6 py-3 text-base font-bold text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)]"
            >
              Continue to Order Form
            </a>
          </div>
        </div>

        <div className="mt-10">
          <CustomerOrderForm
            phoneNumber={phoneNumber}
            productId={product.id}
            productName={product.name}
            productPrice={product.price_label}
            productImage={selectedImage}
          />
        </div>

        {relatedProducts.length ? (
          <div className="mt-14">
            <SectionTitle
              title="Related Products"
              subtitle="More handmade mirror gifts you may love."
            />
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </SiteShell>
  );
}
