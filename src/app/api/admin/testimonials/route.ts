import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const items = await db.testimonial.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ ok: true, data: items });
  } catch (err) {
    return handleRouteError(err, "admin/testimonials");
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  let body: Record<string, unknown> | null;
  try {
    body = await req.json().catch(() => null);
  } catch {
    return NextResponse.json(
      { ok: false, error: "JSON inválido" },
      { status: 400 }
    );
  }
  if (
    !body ||
    typeof body !== "object" ||
    !body.quote ||
    !body.name ||
    !body.role
  ) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  try {
    const b = body as Record<string, unknown>;
    const ratingRaw = Number(b.rating ?? 5);
    const rating = Number.isFinite(ratingRaw)
      ? Math.max(1, Math.min(5, Math.trunc(ratingRaw)))
      : 5;
    const created = await db.testimonial.create({
      data: {
        quote: String(b.quote).slice(0, 2000),
        name: String(b.name).slice(0, 200),
        role: String(b.role).slice(0, 200),
        rating,
        order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
        visible: b.visible !== undefined ? Boolean(b.visible) : true,
      },
    });
    return NextResponse.json({ ok: true, data: created });
  } catch (err) {
    return handleRouteError(err, "admin/testimonials");
  }
}
