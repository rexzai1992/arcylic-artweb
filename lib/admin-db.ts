import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { devStore, withCategory } from "@/lib/dev-store";
import { hasSupabaseAdmin } from "@/lib/env";
import { toSlug } from "@/lib/utils";
import type {
  BrandingSettings,
  Category,
  DashboardStats,
  GalleryImage,
  Product,
  ProductImage,
  WhatsAppSettings,
} from "@/types";

const randomId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;

const normalizeCategoryId = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
};

export const adminDb = {
  async getStats(): Promise<DashboardStats> {
    if (!hasSupabaseAdmin) {
      return {
        totalProducts: devStore.products.length,
        totalCategories: devStore.categories.length,
        totalGalleryImages: devStore.products.reduce(
          (sum, product) => sum + (product.images?.length ?? 0),
          0,
        ),
        featuredProducts: devStore.products.filter((item) => item.is_featured).length,
        activeBanners: 3,
        totalWhatsAppClicks: 0,
        todayWhatsAppClicks: 0,
      };
    }

    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayKey = `whatsapp_clicks_${todayStart.toISOString().slice(0, 10)}`;

    const [products, categories, productImages, totalClicks, todayClicks, clickCounters] =
      await Promise.all([
      client.from("Products").select("id, is_featured", { count: "exact" }),
      client.from("Categories").select("id", { count: "exact" }),
      client.from("ProductImages").select("id", { count: "exact" }),
      client.from("WhatsAppClicks").select("id", { count: "exact" }),
      client
        .from("WhatsAppClicks")
        .select("id", { count: "exact" })
        .gte("created_at", todayStart.toISOString()),
      client
        .from("WebsiteContent")
        .select("key, value")
        .in("key", ["whatsapp_clicks_total", todayKey]),
    ]);

    const counterMap = new Map<string, string>(
      (clickCounters.data ?? []).map((item: any) => [item.key, item.value]),
    );
    const fallbackTotalClicks = Number(counterMap.get("whatsapp_clicks_total") ?? "0");
    const fallbackTodayClicks = Number(counterMap.get(todayKey) ?? "0");

    const featuredProducts =
      products.data?.filter((item: any) => item.is_featured).length ?? 0;

    return {
      totalProducts: products.count ?? 0,
      totalCategories: categories.count ?? 0,
      totalGalleryImages: productImages.count ?? 0,
      featuredProducts,
      activeBanners: 3,
      totalWhatsAppClicks: totalClicks.count ?? fallbackTotalClicks,
      todayWhatsAppClicks: todayClicks.count ?? fallbackTodayClicks,
    };
  },

  async getProducts(): Promise<Product[]> {
    if (!hasSupabaseAdmin) {
      return devStore.products.map(withCategory);
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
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
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((item: any) => ({
      ...item,
      images: item.ProductImages ?? [],
      category: item.Categories ?? null,
    }));
  },

  async saveProduct(payload: Partial<Product> & { images?: Partial<ProductImage>[] }) {
    if (!payload.name) {
      throw new Error("Product name is required");
    }

    if (!hasSupabaseAdmin) {
      const now = new Date().toISOString();
      if (payload.id) {
        const existingIndex = devStore.products.findIndex((item) => item.id === payload.id);
        if (existingIndex < 0) {
          throw new Error("Product not found");
        }
        const current = devStore.products[existingIndex];
        const updated: Product = {
          ...current,
          ...payload,
          slug: payload.slug || toSlug(payload.name),
          updated_at: now,
          category_id: normalizeCategoryId(payload.category_id) ?? null,
          images:
            payload.images?.map((image, index) => ({
              id: image.id ?? randomId(),
              product_id: current.id,
              image_url: image.image_url ?? "",
              sort_order: image.sort_order ?? index + 1,
              is_main: Boolean(image.is_main),
            })) ?? current.images,
        } as Product;

        devStore.products = devStore.products.map((item) =>
          item.id === payload.id ? updated : item,
        );
        return withCategory(updated);
      }

      const newId = randomId();
      const newProduct: Product = {
        id: newId,
        name: payload.name,
        slug: payload.slug || toSlug(payload.name),
        price: payload.price ?? 0,
        price_label: payload.price_label ?? `From RM${payload.price ?? 0}`,
        description: payload.description ?? "",
        category_id: normalizeCategoryId(payload.category_id),
        occasion: payload.occasion ?? "Custom",
        sizes: payload.sizes ?? [],
        customization_options: payload.customization_options ?? [],
        production_time: payload.production_time ?? "",
        is_featured: Boolean(payload.is_featured),
        is_bestseller: Boolean(payload.is_bestseller),
        is_active: payload.is_active ?? true,
        created_at: now,
        updated_at: now,
        images:
          payload.images?.map((image, index) => ({
            id: image.id ?? randomId(),
            product_id: newId,
            image_url: image.image_url ?? "",
            sort_order: image.sort_order ?? index + 1,
            is_main: Boolean(image.is_main),
          })) ?? [],
      };
      devStore.products = [newProduct, ...devStore.products];
      return withCategory(newProduct);
    }

    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }

    const now = new Date().toISOString();
    let resolvedCategoryId = normalizeCategoryId(payload.category_id);

    if (resolvedCategoryId) {
      const { data: categoryById, error: categoryIdError } = await client
        .from("Categories")
        .select("id")
        .eq("id", resolvedCategoryId)
        .maybeSingle();
      if (categoryIdError) {
        throw new Error(categoryIdError.message);
      }

      if (!categoryById) {
        const { data: categoryBySlug, error: categorySlugError } = await client
          .from("Categories")
          .select("id")
          .eq("slug", resolvedCategoryId)
          .maybeSingle();
        if (categorySlugError) {
          throw new Error(categorySlugError.message);
        }
        resolvedCategoryId = categoryBySlug?.id ?? null;
      }
    }

    const productPayload = {
      id: payload.id,
      name: payload.name,
      slug: payload.slug || toSlug(payload.name),
      price: payload.price ?? 0,
      price_label: payload.price_label ?? `From RM${payload.price ?? 0}`,
      description: payload.description ?? "",
      category_id: resolvedCategoryId,
      occasion: payload.occasion ?? "Custom",
      sizes: payload.sizes ?? [],
      customization_options: payload.customization_options ?? [],
      production_time: payload.production_time ?? "",
      is_featured: Boolean(payload.is_featured),
      is_bestseller: Boolean(payload.is_bestseller),
      is_active: payload.is_active ?? true,
      updated_at: now,
    };

    let productId = payload.id;

    if (payload.id) {
      const { error } = await client
        .from("Products")
        .update(productPayload)
        .eq("id", payload.id);
      if (error) {
        throw new Error(error.message);
      }
    } else {
      const { data, error } = await client
        .from("Products")
        .insert({
          ...productPayload,
          created_at: now,
        })
        .select("id")
        .single();
      if (error) {
        throw new Error(error.message);
      }
      productId = data.id;
    }

    if (!productId) {
      throw new Error("Unable to save product");
    }

    if (payload.images) {
      const { error: deleteError } = await client
        .from("ProductImages")
        .delete()
        .eq("product_id", productId);
      if (deleteError) {
        throw new Error(deleteError.message);
      }

      if (payload.images.length) {
        const records = payload.images.map((image, index) => ({
          id: image.id ?? randomId(),
          product_id: productId,
          image_url: image.image_url ?? "",
          sort_order: image.sort_order ?? index + 1,
          is_main: Boolean(image.is_main),
        }));

        const { error: imageError } = await client
          .from("ProductImages")
          .insert(records);
        if (imageError) {
          throw new Error(imageError.message);
        }
      }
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
      .eq("id", productId)
      .single();
    if (error) {
      throw new Error(error.message);
    }

    return {
      ...data,
      images: data.ProductImages ?? [],
      category: data.Categories ?? null,
    } as Product;
  },

  async deleteProduct(id: string) {
    if (!hasSupabaseAdmin) {
      devStore.products = devStore.products.filter((item) => item.id !== id);
      return;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    await client.from("ProductImages").delete().eq("product_id", id);
    const { error } = await client.from("Products").delete().eq("id", id);
    if (error) {
      throw new Error(error.message);
    }
  },

  async getCategories(): Promise<Category[]> {
    if (!hasSupabaseAdmin) {
      return [...devStore.categories].sort((a, b) => a.sort_order - b.sort_order);
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { data, error } = await client
      .from("Categories")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) {
      throw new Error(error.message);
    }
    return data as Category[];
  },

  async saveCategory(payload: Partial<Category>) {
    if (!payload.name) {
      throw new Error("Category name is required");
    }
    if (!hasSupabaseAdmin) {
      if (payload.id) {
        devStore.categories = devStore.categories.map((category) =>
          category.id === payload.id
            ? {
                ...category,
                ...payload,
                slug: payload.slug || toSlug(payload.name!),
              }
            : category,
        );
        return devStore.categories.find((item) => item.id === payload.id)!;
      }
      const created: Category = {
        id: randomId(),
        name: payload.name,
        slug: payload.slug || toSlug(payload.name),
        description: payload.description ?? "",
        image_url: payload.image_url ?? "",
        is_active: payload.is_active ?? true,
        sort_order: payload.sort_order ?? devStore.categories.length + 1,
      };
      devStore.categories = [...devStore.categories, created];
      return created;
    }

    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }

    if (payload.id) {
      const { error } = await client
        .from("Categories")
        .update({
          ...payload,
          slug: payload.slug || toSlug(payload.name),
        })
        .eq("id", payload.id);
      if (error) {
        throw new Error(error.message);
      }
    } else {
      const { error } = await client.from("Categories").insert({
        ...payload,
        slug: payload.slug || toSlug(payload.name),
      });
      if (error) {
        throw new Error(error.message);
      }
    }

    const { data, error } = await client
      .from("Categories")
      .select("*")
      .eq("slug", payload.slug || toSlug(payload.name))
      .order("sort_order", { ascending: true })
      .limit(1)
      .single();

    if (error) {
      throw new Error(error.message);
    }
    return data as Category;
  },

  async deleteCategory(id: string) {
    if (!hasSupabaseAdmin) {
      devStore.categories = devStore.categories.filter((item) => item.id !== id);
      return;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { error } = await client.from("Categories").delete().eq("id", id);
    if (error) {
      throw new Error(error.message);
    }
  },

  async getGallery(): Promise<GalleryImage[]> {
    if (!hasSupabaseAdmin) {
      return [...devStore.gallery].sort((a, b) => a.sort_order - b.sort_order);
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { data, error } = await client
      .from("GalleryImages")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) {
      throw new Error(error.message);
    }
    return data as GalleryImage[];
  },

  async saveGallery(payload: Partial<GalleryImage>) {
    if (!payload.title) {
      throw new Error("Gallery title is required");
    }
    if (!hasSupabaseAdmin) {
      if (payload.id) {
        devStore.gallery = devStore.gallery.map((item) =>
          item.id === payload.id ? ({ ...item, ...payload } as GalleryImage) : item,
        );
        return devStore.gallery.find((item) => item.id === payload.id)!;
      }
      const created: GalleryImage = {
        id: randomId(),
        title: payload.title,
        category: payload.category ?? "Custom Design",
        description: payload.description ?? "",
        image_url: payload.image_url ?? "",
        sort_order: payload.sort_order ?? devStore.gallery.length + 1,
        is_active: payload.is_active ?? true,
      };
      devStore.gallery = [...devStore.gallery, created];
      return created;
    }

    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    if (payload.id) {
      const { error } = await client
        .from("GalleryImages")
        .update(payload)
        .eq("id", payload.id);
      if (error) {
        throw new Error(error.message);
      }
    } else {
      const { error } = await client.from("GalleryImages").insert(payload);
      if (error) {
        throw new Error(error.message);
      }
    }

    const { data, error } = await client
      .from("GalleryImages")
      .select("*")
      .eq("title", payload.title)
      .order("sort_order", { ascending: true })
      .limit(1)
      .single();
    if (error) {
      throw new Error(error.message);
    }
    return data as GalleryImage;
  },

  async deleteGallery(id: string) {
    if (!hasSupabaseAdmin) {
      devStore.gallery = devStore.gallery.filter((item) => item.id !== id);
      return;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { error } = await client.from("GalleryImages").delete().eq("id", id);
    if (error) {
      throw new Error(error.message);
    }
  },

  async getContent() {
    if (!hasSupabaseAdmin) {
      return devStore.content;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { data, error } = await client.from("WebsiteContent").select("*");
    if (error) {
      throw new Error(error.message);
    }
    return (data ?? []).reduce((acc, item: any) => {
      acc[item.key] = item.value;
      return acc;
    }, {} as Record<string, string>);
  },

  async saveContent(payload: Record<string, string>) {
    if (!hasSupabaseAdmin) {
      devStore.content = { ...payload };
      return;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }

    const records = Object.entries(payload).map(([key, value]) => ({
      key,
      value,
    }));

    const { error } = await client
      .from("WebsiteContent")
      .upsert(records, { onConflict: "key" });

    if (error) {
      throw new Error(error.message);
    }
  },

  async getBranding(): Promise<BrandingSettings> {
    if (!hasSupabaseAdmin) {
      return devStore.branding;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { data, error } = await client
      .from("BrandingSettings")
      .select("*")
      .limit(1)
      .single();
    if (error) {
      throw new Error(error.message);
    }
    return data as BrandingSettings;
  },

  async saveBranding(payload: Partial<BrandingSettings>) {
    if (!hasSupabaseAdmin) {
      devStore.branding = {
        ...devStore.branding,
        ...payload,
      } as BrandingSettings;
      return devStore.branding;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }

    const current = await this.getBranding();
    const merged = {
      ...current,
      ...payload,
    };

    const { error } = await client
      .from("BrandingSettings")
      .upsert(merged, { onConflict: "id" });
    if (error) {
      throw new Error(error.message);
    }
    return merged as BrandingSettings;
  },

  async getWhatsApp(): Promise<WhatsAppSettings> {
    if (!hasSupabaseAdmin) {
      return devStore.whatsapp;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const { data, error } = await client
      .from("WhatsAppSettings")
      .select("*")
      .limit(1)
      .single();
    if (error) {
      throw new Error(error.message);
    }
    return data as WhatsAppSettings;
  },

  async saveWhatsApp(payload: Partial<WhatsAppSettings>) {
    if (!hasSupabaseAdmin) {
      devStore.whatsapp = {
        ...devStore.whatsapp,
        ...payload,
      } as WhatsAppSettings;
      return devStore.whatsapp;
    }
    const client = createSupabaseAdminClient();
    if (!client) {
      throw new Error("Supabase admin client is not configured");
    }
    const current = await this.getWhatsApp();
    const merged = {
      ...current,
      ...payload,
    };
    const { error } = await client
      .from("WhatsAppSettings")
      .upsert(merged, { onConflict: "id" });
    if (error) {
      throw new Error(error.message);
    }
    return merged as WhatsAppSettings;
  },
};
