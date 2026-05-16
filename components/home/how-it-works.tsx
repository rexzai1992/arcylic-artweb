import { howItWorks } from "@/lib/site-config";

export function HowItWorks() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {howItWorks.map((step, idx) => (
        <div
          key={step.title}
          className="gift-card p-5"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F75C9C] text-sm font-bold text-white shadow-[0_10px_18px_rgba(247,92,156,0.3)]">
            {idx + 1}
          </span>
          <h3 className="mt-3 text-lg font-bold text-[#1F2A44]">{step.title}</h3>
          <p className="mt-1 text-sm text-[#4a5a79]">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
