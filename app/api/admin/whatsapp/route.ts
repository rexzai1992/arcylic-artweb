import { NextResponse } from "next/server";
import { requireAdminApiUser } from "@/lib/admin-auth";
import { adminDb } from "@/lib/admin-db";

export async function GET() {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const data = await adminDb.getWhatsApp();
    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const payload = await request.json();
    const data = await adminDb.saveWhatsApp(payload);
    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
