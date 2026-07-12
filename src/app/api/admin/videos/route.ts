import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const items = await db.videoShowcase.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ ok: true, data: items });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.title || !body?.src || !body?.poster) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  const created = await db.videoShowcase.create({
    data: {
      title: String(body.title),
      src: String(body.src),
      poster: String(body.poster),
      desc: body.desc ? String(body.desc) : null,
      order: Number(body.order ?? 0),
      visible: Boolean(body.visible ?? true),
    },
  });
  return NextResponse.json({ ok: true, data: created });
}
