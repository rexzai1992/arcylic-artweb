"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, Flower2, Heart, Sparkles } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/track";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { floatingBadges } from "@/lib/site-config";

type HeroProps = {
  headline: string;
  subtitle: string;
  phoneNumber: string;
  heroBackgroundImage?: string;
};

const defaultHeroBackgrounds = [
  "/images/generated/hero-background-user.png",
];

export function Hero({
  headline,
  subtitle,
  phoneNumber,
  heroBackgroundImage,
}: HeroProps) {
  const heroBackground = useMemo(
    () => heroBackgroundImage || defaultHeroBackgrounds[0],
    [heroBackgroundImage],
  );

  const ctaLink = useMemo(
    () =>
      buildWhatsAppLink(
        phoneNumber,
        "Hi, I want to order a personalized acrylic mirror art gift.",
      ),
    [phoneNumber],
  );

  const renderHeadline = () => {
    const normalized = headline.trim().toLowerCase();
    if (normalized === "colorful custom acrylic art gifts") {
      return (
        <>
          <span className="text-[#F75C9C]">Colorful</span>{" "}
          <span className="text-[#7CCBFF]">Custom</span>{" "}
          <span className="text-[#1F2A44]">Acrylic Art Gifts</span>
        </>
      );
    }
    return headline;
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image src={heroBackground} alt="" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-white/6" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        <Heart className="absolute left-[8%] top-[22%] hidden h-7 w-7 text-[#F75C9C]/70 animate-drift sm:block" />
        <Sparkles className="absolute right-[11%] top-[17%] hidden h-7 w-7 text-[#FFD166]/80 animate-twinkle sm:block" />
        <Flower2 className="absolute bottom-[20%] left-[12%] hidden h-7 w-7 text-[#9BE7C7] animate-drift sm:block" />
        <Sparkles className="absolute bottom-[18%] right-[14%] hidden h-5 w-5 text-[#CDB4DB] animate-twinkle sm:block" />
      </div>

      <div className="relative mx-auto min-h-[72vh] max-w-7xl px-4 pb-10 pt-28 sm:pb-14 sm:pt-32 md:flex md:items-center">
        <div className="max-w-2xl">
          <p className="sticker-badge inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#F75C9C]">
            <Heart size={13} className="text-[#F75C9C]" /> Handmade Gift Studio
          </p>
          <h1 className="mt-4 text-3xl leading-tight sm:text-5xl lg:text-6xl font-heading">
            {renderHeadline()}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] text-[#354567] sm:text-lg">{subtitle}</p>
          <div className="mt-7 grid w-full max-w-md gap-3 sm:flex sm:max-w-none sm:flex-wrap">
            <Link
              href="/products"
              className="hover-bounce inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F75C9C] px-6 py-3 font-bold text-white shadow-[0_12px_28px_rgba(247,92,156,0.35)] sm:w-auto"
            >
              View Products
              <ArrowRight size={17} />
            </Link>
            <a
              href={ctaLink}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  source: "hero",
                  pagePath: typeof window !== "undefined" ? window.location.pathname : "",
                })
              }
              className="hover-bounce inline-flex w-full items-center justify-center rounded-full border-2 border-[#25D366] bg-white px-6 py-3 font-bold text-[#25D366] transition hover:bg-[#ecfff3] sm:w-auto"
            >
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {floatingBadges.map((badge) => (
              <span
                key={badge}
                className="sticker-badge px-3 py-1 text-xs font-bold text-[#1F2A44]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
