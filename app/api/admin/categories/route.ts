import { NextResponse } from "next/server";
import { requireAdminApiUser } from "@/lib/admin-auth";
import { adminDb } from "@/lib/admin-db";

export async function GET() {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const data = await adminDb.getCategories();
    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const payload = await request.json();
    const data = await adminDb.saveCategory(payload);
    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  return POST(request);
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApiUser();
  if (!guard.ok) {
    return guard.response;
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }
    await adminDb.deleteCategory(id);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
