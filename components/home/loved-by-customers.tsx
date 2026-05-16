import Image from "next/image";

const reviews = [
  {
    name: "Ananya S.",
    quote:
      "Absolutely beautiful! The quality is amazing and personalization made it special.",
  },
  {
    name: "Rohan M.",
    quote:
      "The colors are so vibrant and bright. Perfect gift for any occasion.",
  },
  {
    name: "Neha K.",
    quote:
      "Excellent craftsmanship and quick delivery. Will definitely order again.",
  },
];

export function LovedByCustomers() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr,0.95fr]">
      <div className="grid gap-4 sm:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.name} className="gift-card p-4">
            <p className="text-sm text-[#FFC83D]">★★★★★</p>
            <p className="mt-2 text-sm text-[#44537a]">{review.quote}</p>
            <p className="mt-4 text-sm font-bold text-[#1F2A44]">- {review.name}</p>
          </article>
        ))}
      </div>
      <div className="relative min-h-[220px] overflow-hidden rounded-[1.75rem] border border-white/90 shadow-[0_16px_35px_rgba(31,42,68,0.14)]">
        <Image
          src="/images/products-cropped/product-6.jpg"
          alt="Happy customers with mirror art gifts"
          fill
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="inline-flex rounded-full bg-[#F75C9C] px-3 py-1 text-xs font-bold text-white shadow-lg">
            See More Reviews
          </p>
        </div>
      </div>
    </div>
  );
}
