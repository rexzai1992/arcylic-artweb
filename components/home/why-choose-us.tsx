import Image from "next/image";
import { Sparkles } from "lucide-react";
import { whyChooseUs } from "@/lib/site-config";

export function WhyChooseUs() {
  return (
    <div className="gift-card overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="p-6 md:p-8">
          <h3 className="font-heading text-3xl text-[#1F2A44]">Why Choose Us?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {whyChooseUs.map((point) => (
              <div
                key={point}
                className="flex items-start gap-2 rounded-2xl bg-[#FFF8EF] p-3"
              >
                <Sparkles size={16} className="mt-0.5 text-[#F75C9C]" />
                <p className="text-sm font-semibold text-[#1F2A44]">{point}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-b-[1.75rem] lg:rounded-b-none lg:rounded-r-[1.75rem]">
          <Image
            src="/images/products-cropped/product-7.jpg"
            alt="Handmade acrylic mirror art details"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
