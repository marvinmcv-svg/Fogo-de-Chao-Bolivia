import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const cuts = await db.meatCut.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ ok: true, data: cuts });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.origin || !body?.desc || !body?.img) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  const created = await db.meatCut.create({
    data: {
      name: String(body.name),
      origin: String(body.origin),
      desc: String(body.desc),
      img: String(body.img),
      order: Number(body.order ?? 0),
      visible: Boolean(body.visible ?? true),
    },
  });
  return NextResponse.json({ ok: true, data: created });
}
