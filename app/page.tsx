import Link from "next/link";
import Image from "next/image";
import { MessageCircleHeart } from "lucide-react";
import { FAQAccordion } from "@/components/faq-accordion";
import { MasonryGallery } from "@/components/home/gallery/masonry-gallery";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedCarousel } from "@/components/home/featured-carousel";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ImageBanners } from "@/components/home/image-banners";
import { LovedByCustomers } from "@/components/home/loved-by-customers";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import {
  getCategories,
  getFeaturedProducts,
  getGalleryImages,
  getSiteSettings,
} from "@/lib/data";
import { parseFAQ } from "@/lib/faq";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default async function Home() {
  const [siteSettings, categories, featuredProducts, gallery] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getFeaturedProducts(),
    getGalleryImages(),
  ]);

  const faqItems = parseFAQ(siteSettings.content.faq_json);
  const phoneNumber = siteSettings.whatsapp.phone_number;

  return (
    <SiteShell>
      <Hero
        headline={siteSettings.content.hero_headline}
        subtitle={siteSettings.content.hero_subtitle}
        phoneNumber={phoneNumber}
        heroBackgroundImage={siteSettings.content.hero_background_image}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle
            title={siteSettings.content.featured_title}
            subtitle={siteSettings.content.featured_subtitle}
          />
        </Reveal>
        <div className="mt-8 rounded-[2rem] border border-white/90 bg-white p-4 shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
          <FeaturedCarousel products={featuredProducts} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4">
        <ImageBanners />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle
            eyebrow="Shop by Occasion"
            title="Shop by Occasion"
            subtitle="Thoughtfully crafted mirror gifts for every celebration."
          />
        </Reveal>
        <div className="mt-8">
          <CategoryGrid categories={categories} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle
            eyebrow="How It Works"
            title="How It Works"
            subtitle="Simple WhatsApp-friendly ordering from design to delivery."
          />
        </Reveal>
        <div className="mt-8">
          <HowItWorks />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle title="Why Choose Us?" />
        </Reveal>
        <div className="mt-8">
          <WhyChooseUs />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle
            title="Loved by Our Customers"
            subtitle="Real smiles, real stories, and heartfelt gifts."
          />
        </Reveal>
        <div className="mt-8">
          <LovedByCustomers />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Reveal>
          <SectionTitle
            eyebrow="Gallery"
            title="Colorful Gift Gallery"
            subtitle="Explore real handmade acrylic mirror art from our customers."
          />
        </Reveal>
        <div className="mt-8">
          <MasonryGallery images={gallery} limit={9} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:gap-10 sm:py-14 lg:grid-cols-[1.4fr,0.6fr]">
        <Reveal>
          <div className="gift-card p-5 sm:p-6">
            <SectionTitle title="Frequently Asked Questions" className="text-left" />
            <div className="mt-5">
              <FAQAccordion items={faqItems} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#FFD166] p-5 text-[#1F2A44] shadow-[0_20px_48px_rgba(31,42,68,0.2)] sm:p-7">
            <span className="doodle-dot animate-drift left-6 top-6 h-3 w-3 bg-white/55" />
            <span className="doodle-dot animate-twinkle right-10 top-12 h-2.5 w-2.5 bg-white/70" />
            <span className="doodle-dot animate-drift bottom-7 right-9 h-3 w-3 bg-white/55" />
            <p className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              Contact
            </p>
            <h3 className="mt-4 text-3xl font-heading text-[#1F2A44] sm:text-4xl">Chat with us on WhatsApp</h3>
            <p className="mt-3 text-sm text-[#2f3f60]">
              {siteSettings.content.contact_text}
            </p>
            <div className="mt-6 space-y-2 text-sm font-medium">
              <p>Phone: +{phoneNumber}</p>
              <p>Email: {siteSettings.content.contact_email ?? "hello@artfulmirrors.com"}</p>
              <p>Instagram: @artfulmirrors</p>
              <p>TikTok: @artfulmirrors</p>
              <p>Facebook: Artful Mirrors</p>
              <p>Address: {siteSettings.content.contact_address ?? "Kuala Lumpur, Malaysia"}</p>
            </div>
            <Link
              href={buildWhatsAppLink(
                phoneNumber,
                "Hi, I want to place an order for acrylic mirror art.",
              )}
              target="_blank"
              rel="noreferrer"
              className="hover-bounce mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1F2A44] sm:w-auto"
            >
              <MessageCircleHeart size={18} /> Chat with us on WhatsApp
            </Link>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/35 bg-white/15 p-2">
              <Image
                src="/images/products-cropped/product-10.jpg"
                alt="Bulk order gifts"
                width={350}
                height={190}
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}
