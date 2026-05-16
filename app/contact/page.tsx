import { Clock3, Mail, MapPin, MessageCircleHeart, Phone } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";
import { getSiteSettings } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const link = buildWhatsAppLink(
    settings.whatsapp.phone_number,
    "Hi, I want to ask about acrylic mirror art gifts.",
  );

  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-32">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s Create Your Perfect Gift"
          subtitle="Reach out anytime. We reply quickly and guide you through personalization."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_12px_30px_rgba(31,42,68,0.1)]">
            <h2 className="text-2xl font-heading text-[#1F2A44]">Contact Details</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#4c5d7d]">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-[#F75C9C]" />
                +{settings.whatsapp.phone_number}
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-[#F75C9C]" />
                {settings.content.contact_email ?? "hello@artfulmirrors.com"}
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-[#F75C9C]" />
                {settings.content.contact_address ?? "Kuala Lumpur, Malaysia"}
              </li>
              <li className="flex items-start gap-2">
                <Clock3 size={16} className="mt-0.5 text-[#F75C9C]" />
                {settings.content.business_hours ?? "Mon - Sat, 9:30 AM - 6:30 PM"}
              </li>
            </ul>
            <div className="mt-5 grid gap-2 text-sm">
              <a href={settings.branding.instagram_url} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={settings.branding.tiktok_url} target="_blank" rel="noreferrer">
                TikTok
              </a>
              <a href={settings.branding.facebook_url} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#F75C9C] via-[#CDB4DB] to-[#7CCBFF] p-7 text-white shadow-[0_20px_50px_rgba(31,42,68,0.2)]">
            <h3 className="text-4xl font-heading">Chat with us on WhatsApp</h3>
            <p className="mt-4 text-sm text-white/95">
              Tell us your occasion, design idea, and personalization details. We will help
              with a preview before production.
            </p>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1F2A44]"
            >
              <MessageCircleHeart size={18} /> Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
