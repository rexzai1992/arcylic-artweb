import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <p className="sticker-badge inline-flex items-center gap-2 px-4 py-1 text-xs font-bold uppercase tracking-wide text-[#F75C9C]">
          <Sparkles size={12} />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-heading text-3xl text-[#1F2A44] md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-base text-[#415170] md:text-lg">{subtitle}</p> : null}
    </div>
  );
}
