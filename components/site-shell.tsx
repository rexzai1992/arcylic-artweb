import type { ReactNode } from "react";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategories, getSiteSettings } from "@/lib/data";

type SiteShellProps = {
  children: ReactNode;
};

export async function SiteShell({ children }: SiteShellProps) {
  const [siteSettings, categories] = await Promise.all([
    getSiteSettings(),
    getCategories(),
  ]);

  const contact = {
    phone: siteSettings.whatsapp.phone_number,
    email: siteSettings.content.contact_email ?? "hello@artfulmirrors.com",
    address:
      siteSettings.content.contact_address ??
      "Kuala Lumpur, Malaysia (By appointment)",
    businessHours:
      siteSettings.content.business_hours ?? "Mon - Sat, 9:30 AM - 6:30 PM",
    instagram: siteSettings.branding.instagram_url,
    tiktok: siteSettings.branding.tiktok_url,
    facebook: siteSettings.branding.facebook_url,
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF]">
      <SiteHeader
        brandName={siteSettings.branding.brand_name}
        phoneNumber={siteSettings.whatsapp.phone_number}
      />
      <main>{children}</main>
      <SiteFooter
        brandName={siteSettings.branding.brand_name}
        footerText={siteSettings.content.footer_text}
        categories={categories}
        contact={contact}
      />
      <FloatingWhatsApp
        enabled={siteSettings.whatsapp.floating_button_enabled}
        phoneNumber={siteSettings.whatsapp.phone_number}
        text={siteSettings.whatsapp.floating_button_text}
      />
    </div>
  );
}
