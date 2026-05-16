import { createClient } from "@supabase/supabase-js";
import {
  mockBrandingSettings,
  mockCategories,
  mockGalleryImages,
  mockProducts,
  mockWebsiteContent,
  mockWhatsAppSettings,
} from "@/lib/mock-data";
import { env, hasSupabase } from "@/lib/env";
import type {
  BrandingSettings,
  Category,
  GalleryImage,
  Product,
  SiteSettings,
  WhatsAppSettings,
} from "@/types";

const createPublicClient = () => {
  if (!hasSupabase) {
    return null;
  }

  return createClient(env.supabaseUrl, env.supabaseAnonKey);
};

const mapProduct = (row: any): Product => ({
  ...row,
  images: row.ProductImages ?? row.images ?? [],
  category: row.Categories ?? row.category ?? null,
});

export const getCategories = async (): Promise<Category[]> => {
  const client = createPublicClient();
  if (!client) {
    return mockCategories;
  }

  const { data, error } = await client
    .from("Categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return mockCategories;
  }

  return data as Category[];
};

export const getProducts = async (): Promise<Product[]> => {
  const client = createPublicClient();
  if (!client) {
    return mockProducts;
  }

  const { data, error } = await client
    .from("Products")
    .select(
      `
      *,
      ProductImages (*),
      Categories (*)
      `,
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return mockProducts;
  }

  return data.map(mapProduct);
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  const products = await getProducts();
  return products.filter((product) => product.is_featured);
};

export const getProductBySlug = async (slug: string): Promise<Product | null> => {
  const client = createPublicClient();
  if (!client) {
    return mockProducts.find((product) => product.slug === slug) ?? null;
  }

  const { data, error } = await client
    .from("Products")
    .select(
      `
      *,
      ProductImages (*),
      Categories (*)
      `,
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) {
    return mockProducts.find((product) => product.slug === slug) ?? null;
  }

  return mapProduct(data);
};

export const getGalleryImages = async (): Promise<GalleryImage[]> => {
  const products = await getProducts();
  const productDriven = products.flatMap((product) =>
    (product.images ?? [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((image, index) => ({
        id: `gallery-${product.id}-${index + 1}`,
        title: product.name,
        category: product.category?.name ?? product.occasion ?? "Custom Design",
        description: product.description,
        image_url: image.image_url,
        sort_order: index + 1,
        is_active: true,
      })),
  );

  if (productDriven.length) {
    return productDriven;
  }

  return mockGalleryImages;
};

export const getBrandingSettings = async (): Promise<BrandingSettings> => {
  const client = createPublicClient();
  if (!client) {
    return mockBrandingSettings;
  }

  const { data, error } = await client
    .from("BrandingSettings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return mockBrandingSettings;
  }

  return data as BrandingSettings;
};

export const getWhatsAppSettings = async (): Promise<WhatsAppSettings> => {
  const client = createPublicClient();
  if (!client) {
    return mockWhatsAppSettings;
  }

  const { data, error } = await client
    .from("WhatsAppSettings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return mockWhatsAppSettings;
  }

  return data as WhatsAppSettings;
};

export const getWebsiteContent = async (): Promise<Record<string, string>> => {
  const client = createPublicClient();
  if (!client) {
    return mockWebsiteContent;
  }

  const { data, error } = await client.from("WebsiteContent").select("*");

  if (error || !data) {
    return mockWebsiteContent;
  }

  return data.reduce(
    (acc, item) => ({
      ...acc,
      [item.key]: item.value,
    }),
    {} as Record<string, string>,
  );
};

export const getSiteSettings = async (): Promise<SiteSettings> => {
  const [branding, whatsapp, content] = await Promise.all([
    getBrandingSettings(),
    getWhatsAppSettings(),
    getWebsiteContent(),
  ]);

  return {
    branding,
    whatsapp,
    content,
  };
};
