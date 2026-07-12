import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

/**
 * Convert features input (string[] or multi-line string) into a sanitized
 * JSON-encoded string array for storage in the PricingTier.features column.
 */
function normalizeFeatures(input: unknown): string {
  let arr: string[];
  if (Array.isArray(input)) {
    arr = input
      .filter((f): f is string => typeof f === "string")
      .map((f) => f.slice(0, 300));
  } else if (typeof input === "string") {
    arr = input
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => s.slice(0, 300));
  } else {
    arr = [];
  }
  return JSON.stringify(arr);
}

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const tiers = await db.pricingTier.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ ok: true, data: tiers });
  } catch (err) {
    return handleRouteError(err, "admin/pricing");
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
    !body.price ||
    !body.per ||
    !body.hours
  ) {
    return NextResponse.json(
      { ok: false, error: "Faltan campos obligatorios" },
      { status: 400 }
    );
  }
  try {
    const b = body as Record<string, unknown>;
    const created = await db.pricingTier.create({
      data: {
        name: String(b.name).slice(0, 200),
        price: String(b.price).slice(0, 100),
        per: String(b.per).slice(0, 100),
        hours: String(b.hours).slice(0, 200),
        features: normalizeFeatures(b.features),
        featured: b.featured !== undefined ? Boolean(b.featured) : false,
        order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
        visible: b.visible !== undefined ? Boolean(b.visible) : true,
      },
    });
    return NextResponse.json({ ok: true, data: created });
  } catch (err) {
    return handleRouteError(err, "admin/pricing");
  }
}
