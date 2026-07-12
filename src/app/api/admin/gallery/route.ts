import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const items = await db.galleryItem.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ ok: true, data: items });
  } catch (err) {
    return handleRouteError(err, "admin/gallery");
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
    !body.src ||
    !body.tag
  ) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  try {
    const b = body as Record<string, unknown>;
    const span = typeof b.span === "string" ? b.span : "normal";
    const safeSpan =
      span === "tall" || span === "wide" ? span : "normal";
    const created = await db.galleryItem.create({
      data: {
        src: String(b.src).slice(0, 2048),
        tag: String(b.tag).slice(0, 100),
        span: safeSpan,
        order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
        visible: b.visible !== undefined ? Boolean(b.visible) : true,
      },
    });
    return NextResponse.json({ ok: true, data: created });
  } catch (err) {
    return handleRouteError(err, "admin/gallery");
  }
}
