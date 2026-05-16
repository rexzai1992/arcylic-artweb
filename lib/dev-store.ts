import {
  mockBrandingSettings,
  mockCategories,
  mockGalleryImages,
  mockProducts,
  mockWebsiteContent,
  mockWhatsAppSettings,
} from "@/lib/mock-data";
import type {
  BrandingSettings,
  Category,
  GalleryImage,
  Product,
  ProductImage,
  WhatsAppSettings,
} from "@/types";

const clonedProducts: Product[] = structuredClone(mockProducts);
const clonedCategories: Category[] = structuredClone(mockCategories);
const clonedGallery: GalleryImage[] = structuredClone(mockGalleryImages);
let contentStore: Record<string, string> = structuredClone(mockWebsiteContent);
let brandingStore: BrandingSettings = structuredClone(mockBrandingSettings);
let whatsappStore: WhatsAppSettings = structuredClone(mockWhatsAppSettings);

export const devStore = {
  get products() {
    return clonedProducts;
  },
  set products(value: Product[]) {
    clonedProducts.splice(0, clonedProducts.length, ...value);
  },
  get categories() {
    return clonedCategories;
  },
  set categories(value: Category[]) {
    clonedCategories.splice(0, clonedCategories.length, ...value);
  },
  get gallery() {
    return clonedGallery;
  },
  set gallery(value: GalleryImage[]) {
    clonedGallery.splice(0, clonedGallery.length, ...value);
  },
  get content() {
    return contentStore;
  },
  set content(value: Record<string, string>) {
    contentStore = value;
  },
  get branding() {
    return brandingStore;
  },
  set branding(value: BrandingSettings) {
    brandingStore = value;
  },
  get whatsapp() {
    return whatsappStore;
  },
  set whatsapp(value: WhatsAppSettings) {
    whatsappStore = value;
  },
};

export const withCategory = (product: Product): Product => ({
  ...product,
  category:
    devStore.categories.find((category) => category.id === product.category_id) ?? null,
});

export const sortImages = (images: ProductImage[]) =>
  [...images].sort((a, b) => a.sort_order - b.sort_order);
