import { NextResponse } from "next/server";
import { requireAdminApiUser } from "@/lib/admin-auth";
import { adminDb } from "@/lib/admin-db";

export async function GET() {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const stats = await adminDb.getStats();
    return NextResponse.json(stats);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
