import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Sin datos" }, { status: 400 });
  }
  const data: Record<string, unknown> = {};
  if (typeof body.src === "string") data.src = body.src;
  if (typeof body.tag === "string") data.tag = body.tag;
  if (typeof body.span === "string") data.span = body.span;
  if (typeof body.order === "number") data.order = body.order;
  if (typeof body.visible === "boolean") data.visible = body.visible;

  const updated = await db.galleryItem.update({ where: { id }, data });
  return NextResponse.json({ ok: true, data: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  await db.galleryItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
