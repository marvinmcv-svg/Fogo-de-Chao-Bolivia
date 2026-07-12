import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const items = await db.galleryItem.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ ok: true, data: items });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.src || !body?.tag) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  const created = await db.galleryItem.create({
    data: {
      src: String(body.src),
      tag: String(body.tag),
      span: String(body.span ?? "normal"),
      order: Number(body.order ?? 0),
      visible: Boolean(body.visible ?? true),
    },
  });
  return NextResponse.json({ ok: true, data: created });
}
