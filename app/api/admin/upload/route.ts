import { NextResponse } from "next/server";
import { requireAdminApiUser } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { hasSupabaseAdmin } from "@/lib/env";

export async function POST(request: Request) {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const bucket = String(formData.get("bucket") ?? "uploads");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    if (!hasSupabaseAdmin) {
      return NextResponse.json({
        url: `https://picsum.photos/seed/${Date.now()}/1200/900`,
      });
    }

    const client = createSupabaseAdminClient();
    if (!client) {
      return NextResponse.json(
        { error: "Supabase admin client is not configured" },
        { status: 500 },
      );
    }

    const fileExtension = file.name.split(".").pop() || "png";
    const safeName = file.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9.-]/g, "");
    const filePath = `${Date.now()}-${safeName || `upload.${fileExtension}`}`;
    const arrayBuffer = await file.arrayBuffer();

    const { error: uploadError } = await client.storage
      .from(bucket)
      .upload(filePath, Buffer.from(arrayBuffer), {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = client.storage.from(bucket).getPublicUrl(filePath);

    return NextResponse.json({ url: data.publicUrl });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
