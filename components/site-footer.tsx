import Link from "next/link";
import { Phone, Clock3, MapPin, Mail, Heart } from "lucide-react";
import { navigationLinks } from "@/lib/site-config";
import type { Category } from "@/types";

type SiteFooterProps = {
  brandName: string;
  footerText: string;
  categories: Category[];
  contact: {
    phone: string;
    email: string;
    address: string;
    businessHours: string;
    instagram: string;
    tiktok: string;
    facebook: string;
  };
};

export function SiteFooter({
  brandName,
  footerText,
  categories,
  contact,
}: SiteFooterProps) {
  return (
    <footer className="wavy-top relative mt-24 bg-[#FFD6E8] text-[#1F2A44]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-heading text-2xl text-[#F75C9C] sm:text-3xl">{brandName}</h3>
          <p className="mt-4 text-sm text-[#324367]">{footerText}</p>
        </div>
        <div>
          <h4 className="text-lg font-bold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#334668] hover:text-[#F75C9C]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold">Product Categories</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.slice(0, 6).map((category) => (
              <li key={category.id} className="text-[#334668]">
                {category.name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#334668]">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 text-[#F75C9C]" /> +{contact.phone}
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-[#F75C9C]" /> {contact.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-[#F75C9C]" /> {contact.address}
            </li>
            <li className="flex items-start gap-2">
              <Clock3 size={16} className="mt-0.5 text-[#F75C9C]" /> {contact.businessHours}
            </li>
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#F75C9C]">
                IG
              </span>
            </a>
            <a href={contact.facebook} target="_blank" rel="noreferrer">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#F75C9C]">
                FB
              </span>
            </a>
            <a href={contact.tiktok} target="_blank" rel="noreferrer">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#F75C9C]">
                TT
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#f1b9d1] py-4 text-center text-xs text-[#334668]">
        <span className="inline-flex items-center gap-1">
          Crafted with <Heart size={13} className="text-[#F75C9C]" /> by {brandName} -{" "}
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
