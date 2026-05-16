import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

const storyCards = [
  { src: "/images/products-cropped/product-1.jpg", alt: "Happy Teacher's Day mirror art" },
  { src: "/images/products-cropped/product-2.jpg", alt: "Thank You Teacher mirror art" },
  { src: "/images/products-cropped/product-5.jpg", alt: "Happy Birthday mirror art" },
  { src: "/images/products-cropped/product-10.jpg", alt: "Thank You for Everything mirror art" },
];

export function ImageBanners() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_16px_36px_rgba(31,42,68,0.14)]">
      <div className="grid gap-px bg-[#F3E9DF] sm:grid-cols-2 lg:grid-cols-[0.95fr,1fr,1fr,1fr,1fr]">
        <div className="flex flex-col justify-between bg-[#CDB4DB]/65 p-5 text-[#1F2A44] sm:col-span-2 lg:col-span-1 lg:p-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#F75C9C]">
              <Heart size={14} /> Story Collection
            </p>
            <h3 className="mt-3 text-3xl font-heading leading-tight lg:text-4xl">Made to Reflect Your Story</h3>
            <p className="mt-3 text-sm text-[#2E3A58]">
              Every piece is unique, just like the moments you celebrate.
            </p>
          </div>
          <Link
            href="/gallery"
            className="hover-bounce mt-5 inline-flex w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1F2A44]"
          >
            Explore Gallery
          </Link>
        </div>

        {storyCards.map((card) => (
          <div key={card.src} className="relative min-h-[170px] overflow-hidden bg-white sm:min-h-[210px] lg:min-h-[220px]">
            <Image src={card.src} alt={card.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
