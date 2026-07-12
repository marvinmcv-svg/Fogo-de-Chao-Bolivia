import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const cuts = await db.meatCut.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ ok: true, data: cuts });
  } catch (err) {
    return handleRouteError(err, "admin/cuts");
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
    !body.name ||
    !body.origin ||
    !body.desc ||
    !body.img
  ) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  try {
    const b = body as Record<string, unknown>;
    const created = await db.meatCut.create({
      data: {
        name: String(b.name).slice(0, 200),
        origin: String(b.origin).slice(0, 200),
        desc: String(b.desc).slice(0, 2000),
        img: String(b.img).slice(0, 2048),
        order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
        visible: b.visible !== undefined ? Boolean(b.visible) : true,
      },
    });
    return NextResponse.json({ ok: true, data: created });
  } catch (err) {
    return handleRouteError(err, "admin/cuts");
  }
}
