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
  if (typeof b.quote === "string") data.quote = b.quote.slice(0, 2000);
  if (typeof b.name === "string") data.name = b.name.slice(0, 200);
  if (typeof b.role === "string") data.role = b.role.slice(0, 200);
  if (typeof b.rating === "number" && Number.isFinite(b.rating)) {
    data.rating = Math.max(1, Math.min(5, Math.trunc(b.rating)));
  }
  if (typeof b.order === "number" && Number.isFinite(b.order)) data.order = b.order;
  if (typeof b.visible === "boolean") data.visible = b.visible;

  try {
    const updated = await db.testimonial.update({ where: { id }, data });
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    return handleRouteError(err, "admin/testimonials/[id]");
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
    await db.testimonial.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleRouteError(err, "admin/testimonials/[id]");
  }
}
