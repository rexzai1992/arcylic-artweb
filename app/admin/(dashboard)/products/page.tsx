"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import {
  ImageUploader,
  type UploadImageItem,
} from "@/components/admin/image-uploader";
import { adminApi } from "@/lib/admin-api";
import { toSlug } from "@/lib/utils";
import type { Category, Product } from "@/types";

type ProductForm = {
  id?: string;
  name: string;
  price: string;
  price_label: string;
  description: string;
  category_id: string;
  occasion: string;
  sizes: string;
  customization_options: string;
  production_time: string;
  is_featured: boolean;
  is_bestseller: boolean;
  is_active: boolean;
};

const initialForm: ProductForm = {
  name: "",
  price: "89",
  price_label: "From RM89",
  description: "",
  category_id: "",
  occasion: "",
  sizes: "A5, A4, A3",
  customization_options: "Name, Date, Quote / message",
  production_time: "3-5 working days",
  is_featured: false,
  is_bestseller: false,
  is_active: true,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ProductForm>(initialForm);
  const [images, setImages] = useState<UploadImageItem[]>([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        adminApi.getProducts(),
        adminApi.getCategories(),
      ]);
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (fetchError: any) {
      setError(fetchError.message ?? "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetModal = () => {
    setForm(initialForm);
    setImages([]);
    setIsModalOpen(false);
  };

  const openCreate = () => {
    setForm(initialForm);
    setImages([]);
    setError(null);
    setIsModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setForm({
      id: product.id,
      name: product.name,
      price: String(product.price),
      price_label: product.price_label,
      description: product.description,
      category_id: product.category_id ?? "",
      occasion: product.occasion,
      sizes: product.sizes.join(", "),
      customization_options: product.customization_options.join(", "),
      production_time: product.production_time,
      is_featured: product.is_featured,
      is_bestseller: product.is_bestseller,
      is_active: product.is_active,
    });
    setImages(
      (product.images ?? []).map((item) => ({
        id: item.id,
        url: item.image_url,
        isMain: item.is_main,
        sortOrder: item.sort_order,
      })),
    );
    setError(null);
    setIsModalOpen(true);
  };

  const onDelete = async (id: string) => {
    if (!window.confirm("Delete this product?")) {
      return;
    }
    try {
      await adminApi.deleteProduct(id);
      await loadData();
    } catch (deleteError: any) {
      setError(deleteError.message ?? "Delete failed");
    }
  };

  const sortedImages = useMemo(
    () => [...images].sort((a, b) => a.sortOrder - b.sortOrder),
    [images],
  );

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const resolvedImages = await Promise.all(
        sortedImages.map(async (image, index) => {
          if (image.file) {
            const uploaded = await adminApi.uploadImage(image.file, "product-images");
            return {
              id: image.id.includes("-") ? undefined : image.id,
              image_url: uploaded.url,
              sort_order: index + 1,
              is_main: Boolean(image.isMain),
            };
          }
          return {
            id: image.id.includes("-") ? undefined : image.id,
            image_url: image.url,
            sort_order: index + 1,
            is_main: Boolean(image.isMain),
          };
        }),
      );

      const payload = {
        id: form.id,
        name: form.name,
        slug: toSlug(form.name),
        price: Number(form.price),
        price_label: form.price_label,
        description: form.description,
        category_id: form.category_id || null,
        occasion: form.occasion || "Custom",
        sizes: form.sizes
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        customization_options: form.customization_options
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        production_time: form.production_time,
        is_featured: form.is_featured,
        is_bestseller: form.is_bestseller,
        is_active: form.is_active,
        images: resolvedImages,
      };

      await adminApi.saveProduct(payload);
      resetModal();
      await loadData();
    } catch (saveError: any) {
      setError(saveError.message ?? "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <AdminTopbar
        title="Products"
        subtitle="Add, edit, and manage product cards, details, and image galleries."
      />

      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#F75C9C] px-4 py-2 text-sm font-bold text-white"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <p className="mb-4 rounded-2xl bg-[#FFF8EF] p-3 text-sm text-[#415178]">
        Product images now automatically appear in the Gallery page.
      </p>

      {error ? (
        <p className="mb-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">{error}</p>
      ) : null}

      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_30px_rgba(31,42,68,0.08)]">
        <table className="min-w-full text-sm">
          <thead className="bg-[#F6FAFF] text-left text-[#3f4f70]">
            <tr>
              <th className="px-4 py-3 font-bold">Product</th>
              <th className="px-4 py-3 font-bold">Price</th>
              <th className="px-4 py-3 font-bold">Category</th>
              <th className="px-4 py-3 font-bold">Featured</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-4 py-5 text-[#506080]" colSpan={6}>
                  Loading products...
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-t border-[#edf2fa]">
                  <td className="px-4 py-3">
                    <p className="font-bold text-[#1F2A44]">{product.name}</p>
                    <p className="text-xs text-[#60708f]">{product.slug}</p>
                  </td>
                  <td className="px-4 py-3">{product.price_label}</td>
                  <td className="px-4 py-3">
                    {categories.find((item) => item.id === product.category_id)?.name ??
                      product.occasion}
                  </td>
                  <td className="px-4 py-3">{product.is_featured ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">{product.is_active ? "Active" : "Disabled"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        className="rounded-full bg-[#EEF8FF] p-2 text-[#1F2A44]"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(product.id)}
                        className="rounded-full bg-[#FFE8ED] p-2 text-[#c32f54]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1f2a44]/45 p-4">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(31,42,68,0.25)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-heading text-[#1F2A44]">
                {form.id ? "Edit Product" : "Add Product"}
              </h2>
              <button
                type="button"
                onClick={resetModal}
                className="rounded-full bg-[#F4F7FD] p-2 text-[#4d5d7d]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={onSave} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Product Name
                  <input
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    required
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Price (numeric)
                  <input
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                    required
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Price Label
                  <input
                    value={form.price_label}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price_label: e.target.value }))
                    }
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Category
                  <select
                    value={form.category_id}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category_id: e.target.value }))
                    }
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Occasion
                  <input
                    value={form.occasion}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, occasion: e.target.value }))
                    }
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Estimated Production Time
                  <input
                    value={form.production_time}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, production_time: e.target.value }))
                    }
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Available Sizes (comma separated)
                  <input
                    value={form.sizes}
                    onChange={(e) => setForm((prev) => ({ ...prev, sizes: e.target.value }))}
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                  Custom Options (comma separated)
                  <input
                    value={form.customization_options}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        customization_options: e.target.value,
                      }))
                    }
                    className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                Description
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="flex items-center gap-2 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm font-semibold text-[#1F2A44]">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, is_featured: e.target.checked }))
                    }
                  />
                  Featured Product
                </label>
                <label className="flex items-center gap-2 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm font-semibold text-[#1F2A44]">
                  <input
                    type="checkbox"
                    checked={form.is_bestseller}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, is_bestseller: e.target.checked }))
                    }
                  />
                  Bestseller
                </label>
                <label className="flex items-center gap-2 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm font-semibold text-[#1F2A44]">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, is_active: e.target.checked }))
                    }
                  />
                  Active
                </label>
              </div>

              <ImageUploader
                label="Product Images (drag/drop, reorder, set main)"
                images={images}
                onChange={setImages}
                allowMainSelection
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={resetModal}
                  className="rounded-full border border-[#D5E2F5] px-4 py-2 text-sm font-bold text-[#1F2A44]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#F75C9C] px-5 py-2 text-sm font-bold text-white disabled:opacity-70"
                >
                  {saving ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
