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
  if (typeof b.name === "string") data.name = b.name.slice(0, 200);
  if (typeof b.price === "string") data.price = b.price.slice(0, 100);
  if (typeof b.per === "string") data.per = b.per.slice(0, 100);
  if (typeof b.hours === "string") data.hours = b.hours.slice(0, 200);
  if (b.features !== undefined) data.features = normalizeFeatures(b.features);
  if (typeof b.featured === "boolean") data.featured = b.featured;
  if (typeof b.order === "number" && Number.isFinite(b.order)) data.order = b.order;
  if (typeof b.visible === "boolean") data.visible = b.visible;

  try {
    const updated = await db.pricingTier.update({ where: { id }, data });
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    return handleRouteError(err, "admin/pricing/[id]");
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
    await db.pricingTier.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleRouteError(err, "admin/pricing/[id]");
  }
}
