import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json().catch(() => null);
  } catch {
    return NextResponse.json(
      { ok: false, error: "JSON inválido" },
      { status: 400 }
    );
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Sin datos" }, { status: 400 });
  }
  const b = body as Record<string, unknown>;
  const data: Record<string, unknown> = {};
  if (typeof b.title === "string") data.title = b.title.slice(0, 200);
  if (typeof b.src === "string") data.src = b.src.slice(0, 2048);
  if (typeof b.poster === "string") data.poster = b.poster.slice(0, 2048);
  if (b.desc === null) data.desc = null;
  else if (typeof b.desc === "string") data.desc = b.desc.slice(0, 1000);
  if (typeof b.order === "number" && Number.isFinite(b.order)) data.order = b.order;
  if (typeof b.visible === "boolean") data.visible = b.visible;

  try {
    const updated = await db.videoShowcase.update({ where: { id }, data });
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    return handleRouteError(err, "admin/videos/[id]");
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await db.videoShowcase.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleRouteError(err, "admin/videos/[id]");
  }
}
