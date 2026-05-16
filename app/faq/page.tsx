import { FAQAccordion } from "@/components/faq-accordion";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getSiteSettings } from "@/lib/data";
import { parseFAQ } from "@/lib/faq";

export default async function FAQPage() {
  const settings = await getSiteSettings();
  const items = parseFAQ(settings.content.faq_json);

  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-4 pb-14 pt-32">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about custom acrylic mirror gifts."
        />
        <div className="mt-8 rounded-[2rem] bg-white p-6 shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
          <FAQAccordion items={items} />
        </div>
      </section>
    </SiteShell>
  );
}
