import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const tiers = await db.pricingTier.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ ok: true, data: tiers });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.price || !body?.per || !body?.hours) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  const features = Array.isArray(body.features)
    ? body.features
    : typeof body.features === "string"
    ? body.features
        .split("\n")
        .map((s: string) => s.trim())
        .filter(Boolean)
    : [];

  const created = await db.pricingTier.create({
    data: {
      name: String(body.name),
      price: String(body.price),
      per: String(body.per),
      hours: String(body.hours),
      features: JSON.stringify(features),
      featured: Boolean(body.featured ?? false),
      order: Number(body.order ?? 0),
      visible: Boolean(body.visible ?? true),
    },
  });
  return NextResponse.json({ ok: true, data: created });
}
