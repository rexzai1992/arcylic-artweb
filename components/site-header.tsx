"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { navigationLinks } from "@/lib/site-config";
import { trackWhatsAppClick } from "@/lib/track";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  brandName: string;
  phoneNumber: string;
};

export function SiteHeader({ brandName, phoneNumber }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 22);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const whatsappLink = useMemo(
    () =>
      buildWhatsAppLink(
        phoneNumber,
        "Hi, I would like to place an order for a personalized acrylic mirror gift.",
      ),
    [phoneNumber],
  );

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) {
      return;
    }
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    setIsSearchOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isCompact ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div
            className={cn(
              "rounded-[2rem] border border-white/90 bg-white/85 px-4 sm:px-6 shadow-[0_18px_45px_rgba(31,42,68,0.18)] backdrop-blur-md",
              isCompact ? "py-2" : "py-3",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <Link href="/" className="group flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-heading text-[#F75C9C]">
                  {brandName}
                </span>
                <span className="hidden sm:inline-block rounded-full border border-[#ffd6e8] bg-[#FFF3FA] px-2 py-1 text-xs font-bold text-[#F75C9C]">
                  handmade
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {navigationLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-bold transition",
                      pathname === item.href
                        ? "bg-[#FFE2EF] text-[#F75C9C]"
                        : "text-[#1F2A44] hover:bg-[#EEF8FF]",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Open search"
                  onClick={() => setIsSearchOpen(true)}
                  className="hover-bounce inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F8FF] text-[#1F2A44] hover:bg-[#E4F1FF] sm:h-10 sm:w-10"
                >
                  <Search size={18} />
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      source: "header",
                      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
                    })
                  }
                  className="hover-bounce inline-flex items-center rounded-full bg-[#25D366] px-3 py-2 text-xs font-bold text-white shadow-[0_10px_24px_rgba(37,211,102,0.35)] sm:px-4 sm:text-sm"
                >
                  <span className="sm:hidden">WA</span>
                  <span className="hidden sm:inline">WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen((prev) => !prev)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0F8] text-[#F75C9C] sm:h-10 sm:w-10 lg:hidden"
                  aria-label="Toggle menu"
                >
                  {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
                </button>
              </div>
            </div>

            {isMobileOpen ? (
              <nav className="mt-3 grid gap-2 border-t border-[#F1E7DC] pt-3 lg:hidden">
                {navigationLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-4 py-2 text-sm font-bold",
                      pathname === item.href
                        ? "bg-[#FFE2EF] text-[#F75C9C]"
                        : "text-[#1F2A44] bg-[#F8FBFF]",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      source: "mobile-menu",
                      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
                    })
                  }
                  className="rounded-2xl bg-[#25D366] px-4 py-2 text-center text-sm font-bold text-white"
                >
                  Order on WhatsApp
                </a>
              </nav>
            ) : null}
          </div>
        </div>
      </header>

      {isSearchOpen ? (
        <div className="fixed inset-0 z-[60] bg-[#1f2a44]/35 p-4 backdrop-blur-sm">
          <div className="mx-auto mt-28 max-w-xl rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(31,42,68,0.3)]">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-2xl font-heading text-[#1F2A44]">Search Products</h3>
              <button
                type="button"
                className="rounded-full bg-[#FFF3FA] p-2 text-[#F75C9C]"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-2 text-sm text-[#42527a]">
              Find your perfect personalized acrylic mirror gift.
            </p>
            <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={handleSearch}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-2xl border border-[#DDE8F5] px-4 py-3 outline-none focus:border-[#7CCBFF]"
                placeholder="Search by product, occasion, or style..."
              />
              <button
                type="submit"
                className="rounded-2xl bg-[#F75C9C] px-5 py-3 font-bold text-white sm:w-auto"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
