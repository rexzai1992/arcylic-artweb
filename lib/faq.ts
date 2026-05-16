import type { FAQItem } from "@/components/faq-accordion";

export const parseFAQ = (value: string | undefined): FAQItem[] => {
  if (!value) {
    return [];
  }
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is FAQItem =>
          typeof item?.question === "string" && typeof item?.answer === "string",
      );
    }
  } catch {
    return [];
  }
  return [];
};
