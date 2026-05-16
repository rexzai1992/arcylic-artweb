import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type Payload = {
  productId?: string | null;
  productName?: string | null;
  source?: string | null;
  pagePath?: string | null;
};

async function incrementWebsiteCounter(client: ReturnType<typeof createSupabaseAdminClient>, key: string) {
  if (!client) {
    return;
  }

  const { data } = await client
    .from("WebsiteContent")
    .select("value")
    .eq("key", key)
    .maybeSingle();

  const current = Number(data?.value ?? "0");
  await client
    .from("WebsiteContent")
    .upsert({ key, value: String(Number.isFinite(current) ? current + 1 : 1) }, { onConflict: "key" });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Payload;
    const client = createSupabaseAdminClient();

    if (client) {
      const { error } = await client.from("WhatsAppClicks").insert({
        product_id: body.productId ?? null,
        product_name: body.productName ?? "",
        source: body.source ?? "unknown",
        page_path: body.pagePath ?? "",
      });

      const todayKey = `whatsapp_clicks_${new Date().toISOString().slice(0, 10)}`;
      await Promise.all([
        incrementWebsiteCounter(client, "whatsapp_clicks_total"),
        incrementWebsiteCounter(client, todayKey),
      ]);

      if (error) {
        return NextResponse.json({ ok: true });
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
