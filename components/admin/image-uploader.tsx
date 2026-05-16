"use client";

import { ImagePlus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type UploadImageItem = {
  id: string;
  url: string;
  file?: File;
  isMain?: boolean;
  sortOrder: number;
};

type ImageUploaderProps = {
  label: string;
  images: UploadImageItem[];
  onChange: (images: UploadImageItem[]) => void;
  multiple?: boolean;
  allowMainSelection?: boolean;
};

const randomId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function ImageUploader({
  label,
  images,
  onChange,
  multiple = true,
  allowMainSelection = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const onFiles = (files: FileList | null) => {
    if (!files?.length) {
      return;
    }

    const incoming = Array.from(files).map((file, idx) => ({
      id: randomId(),
      url: URL.createObjectURL(file),
      file,
      isMain: !images.length && idx === 0,
      sortOrder: images.length + idx + 1,
    }));

    if (!multiple) {
      onChange(incoming.slice(0, 1));
      return;
    }

    onChange([...images, ...incoming]);
  };

  const removeImage = (id: string) => {
    const filtered = images
      .filter((image) => image.id !== id)
      .map((image, index) => ({ ...image, sortOrder: index + 1 }));
    onChange(filtered);
  };

  const setAsMain = (id: string) => {
    onChange(images.map((image) => ({ ...image, isMain: image.id === id })));
  };

  const reorder = (fromId: string, toId: string) => {
    const current = [...images];
    const fromIdx = current.findIndex((item) => item.id === fromId);
    const toIdx = current.findIndex((item) => item.id === toId);
    if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) {
      return;
    }
    const [moved] = current.splice(fromIdx, 1);
    current.splice(toIdx, 0, moved);
    onChange(current.map((item, index) => ({ ...item, sortOrder: index + 1 })));
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-[#1F2A44]">{label}</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDrop={(e) => {
          e.preventDefault();
          onFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => e.preventDefault()}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#C5D8F3] bg-[#F8FBFF] px-4 py-7 text-sm font-semibold text-[#3d4f72]"
      >
        <ImagePlus size={18} />
        Drag and drop images here, or click to upload
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        multiple={multiple}
        onChange={(e) => onFiles(e.target.files)}
      />

      {images.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {images.map((image) => (
            <div
              key={image.id}
              draggable
              onDragStart={() => setDraggedId(image.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedId) {
                  reorder(draggedId, image.id);
                }
              }}
              className={cn(
                "rounded-2xl border bg-white p-2",
                image.isMain ? "border-[#F75C9C]" : "border-[#D9E4F6]",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt="Upload preview" className="h-36 w-full rounded-xl object-cover" />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-xs text-[#4f5f7f]">Order #{image.sortOrder}</span>
                <div className="flex items-center gap-2">
                  {allowMainSelection ? (
                    <button
                      type="button"
                      onClick={() => setAsMain(image.id)}
                      className={cn(
                        "rounded-full px-2 py-1 text-xs font-bold",
                        image.isMain
                          ? "bg-[#F75C9C] text-white"
                          : "bg-[#EEF8FF] text-[#1F2A44]",
                      )}
                    >
                      {image.isMain ? "Main" : "Set Main"}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => removeImage(image.id)}
                    className="rounded-full bg-[#FFE8ED] p-1.5 text-[#ce254d]"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
