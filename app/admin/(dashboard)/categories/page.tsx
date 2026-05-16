"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import {
  ImageUploader,
  type UploadImageItem,
} from "@/components/admin/image-uploader";
import { adminApi } from "@/lib/admin-api";
import { toSlug } from "@/lib/utils";
import type { Category } from "@/types";

type CategoryForm = {
  id?: string;
  name: string;
  description: string;
  is_active: boolean;
  sort_order: string;
};

const initialForm: CategoryForm = {
  name: "",
  description: "",
  is_active: true,
  sort_order: "1",
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<CategoryForm>(initialForm);
  const [image, setImage] = useState<UploadImageItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const response = await adminApi.getCategories();
      setCategories(response.data);
    } catch (fetchError: any) {
      setError(fetchError.message ?? "Failed to load categories");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetModal = () => {
    setForm(initialForm);
    setImage([]);
    setIsModalOpen(false);
  };

  const openCreate = () => {
    setForm({ ...initialForm, sort_order: String(categories.length + 1) });
    setImage([]);
    setIsModalOpen(true);
  };

  const openEdit = (category: Category) => {
    setForm({
      id: category.id,
      name: category.name,
      description: category.description,
      is_active: category.is_active,
      sort_order: String(category.sort_order),
    });
    setImage([
      {
        id: category.id,
        url: category.image_url,
        sortOrder: 1,
        isMain: true,
      },
    ]);
    setIsModalOpen(true);
  };

  const onDelete = async (id: string) => {
    if (!window.confirm("Delete this category?")) {
      return;
    }
    await adminApi.deleteCategory(id);
    await loadData();
  };

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      let imageUrl = image[0]?.url ?? "";
      if (image[0]?.file) {
        const uploaded = await adminApi.uploadImage(image[0].file, "category-images");
        imageUrl = uploaded.url;
      }

      await adminApi.saveCategory({
        id: form.id,
        name: form.name,
        slug: toSlug(form.name),
        description: form.description,
        image_url: imageUrl,
        is_active: form.is_active,
        sort_order: Number(form.sort_order) || 1,
      });
      resetModal();
      await loadData();
    } catch (saveError: any) {
      setError(saveError.message ?? "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <AdminTopbar
        title="Categories"
        subtitle="Manage occasion categories and cards shown in storefront filters."
      />
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#F75C9C] px-4 py-2 text-sm font-bold text-white"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      {error ? (
        <p className="mb-4 rounded-2xl bg-[#FFF1F1] p-3 text-sm text-[#b2364d]">{error}</p>
      ) : null}

      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_30px_rgba(31,42,68,0.08)]">
        <table className="min-w-full text-sm">
          <thead className="bg-[#F6FAFF] text-left text-[#3f4f70]">
            <tr>
              <th className="px-4 py-3 font-bold">Name</th>
              <th className="px-4 py-3 font-bold">Description</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-t border-[#edf2fa]">
                <td className="px-4 py-3">
                  <p className="font-bold text-[#1F2A44]">{category.name}</p>
                  <p className="text-xs text-[#60708f]">{category.slug}</p>
                </td>
                <td className="px-4 py-3 text-[#4f5f7f]">{category.description}</td>
                <td className="px-4 py-3">{category.is_active ? "Active" : "Disabled"}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(category)}
                      className="rounded-full bg-[#EEF8FF] p-2 text-[#1F2A44]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(category.id)}
                      className="rounded-full bg-[#FFE8ED] p-2 text-[#c32f54]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1f2a44]/45 p-4">
          <div className="mx-auto max-w-2xl rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(31,42,68,0.25)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-heading text-[#1F2A44]">
                {form.id ? "Edit Category" : "Add Category"}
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
              <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                Category Name
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  required
                  className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                />
              </label>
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
              <label className="grid gap-2 text-sm font-semibold text-[#1F2A44]">
                Sort Order
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, sort_order: e.target.value }))
                  }
                  className="rounded-2xl border border-[#D7E3F4] px-4 py-3 outline-none focus:border-[#F75C9C]"
                />
              </label>
              <label className="flex items-center gap-2 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm font-semibold text-[#1F2A44]">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, is_active: e.target.checked }))
                  }
                />
                Category Active
              </label>
              <ImageUploader
                label="Category Image"
                images={image}
                onChange={setImage}
                multiple={false}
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
                  {saving ? "Saving..." : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
