import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getSiteSettings } from "@/lib/data";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-4 pb-14 pt-32">
        <SectionTitle
          eyebrow="About"
          title={`About ${settings.branding.brand_name}`}
          subtitle={settings.content.about_text}
        />
        <div className="mt-8 rounded-[2rem] bg-white p-7 text-[#3f4f70] shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
          <p className="text-base leading-relaxed">
            We create colorful handmade acrylic mirror art gifts that are fully
            personalized for your loved ones. Every piece is crafted with care and
            finished with vibrant, joyful details that reflect your story.
          </p>
          <p className="mt-4 text-base leading-relaxed">
            Whether you are celebrating teachers, weddings, birthdays, family moments,
            graduations, or company appreciation, our goal is to make each gift feel
            heartfelt and unforgettable.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
