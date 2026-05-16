import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export const currency = (amount: number) => `RM${amount.toFixed(0)}`;

export const ensureLeadingPlus = (phone: string) =>
  phone.replace(/^\+/, "").replace(/\s+/g, "");
