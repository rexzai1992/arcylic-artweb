import type {
  BrandingSettings,
  Category,
  DashboardStats,
  GalleryImage,
  Product,
  ProductImage,
  WhatsAppSettings,
} from "@/types";

type ProductPayload = Partial<Omit<Product, "images">> & {
  images?: Array<Partial<Omit<ProductImage, "product_id">>>;
};

async function parse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.error ?? "Request failed");
  }
  return response.json() as Promise<T>;
}

export const adminApi = {
  getStats: () => fetch("/api/admin/stats").then((res) => parse<DashboardStats>(res)),
  getProducts: () =>
    fetch("/api/admin/products").then((res) => parse<{ data: Product[] }>(res)),
  saveProduct: (payload: ProductPayload) =>
    fetch("/api/admin/products", {
      method: payload.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ data: Product }>(res)),
  deleteProduct: (id: string) =>
    fetch(`/api/admin/products?id=${id}`, { method: "DELETE" }).then((res) =>
      parse<{ success: boolean }>(res),
    ),
  getCategories: () =>
    fetch("/api/admin/categories").then((res) => parse<{ data: Category[] }>(res)),
  saveCategory: (payload: Partial<Category>) =>
    fetch("/api/admin/categories", {
      method: payload.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ data: Category }>(res)),
  deleteCategory: (id: string) =>
    fetch(`/api/admin/categories?id=${id}`, { method: "DELETE" }).then((res) =>
      parse<{ success: boolean }>(res),
    ),
  getGallery: () =>
    fetch("/api/admin/gallery").then((res) => parse<{ data: GalleryImage[] }>(res)),
  saveGallery: (payload: Partial<GalleryImage>) =>
    fetch("/api/admin/gallery", {
      method: payload.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ data: GalleryImage }>(res)),
  deleteGallery: (id: string) =>
    fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" }).then((res) =>
      parse<{ success: boolean }>(res),
    ),
  getContent: () =>
    fetch("/api/admin/content").then((res) =>
      parse<{ data: Record<string, string> }>(res),
    ),
  saveContent: (payload: Record<string, string>) =>
    fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ success: boolean }>(res)),
  getBranding: () =>
    fetch("/api/admin/branding").then((res) => parse<{ data: BrandingSettings }>(res)),
  saveBranding: (payload: Partial<BrandingSettings>) =>
    fetch("/api/admin/branding", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ data: BrandingSettings }>(res)),
  getWhatsApp: () =>
    fetch("/api/admin/whatsapp").then((res) => parse<{ data: WhatsAppSettings }>(res)),
  saveWhatsApp: (payload: Partial<WhatsAppSettings>) =>
    fetch("/api/admin/whatsapp", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then((res) => parse<{ data: WhatsAppSettings }>(res)),
  uploadImage: async (file: File, bucket: string) => {
    const data = new FormData();
    data.append("file", file);
    data.append("bucket", bucket);
    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: data,
    });
    return parse<{ url: string }>(response);
  },
};
