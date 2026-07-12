import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn, ADMIN_PASSWORD_KEY, ADMIN_USERNAME_KEY } from "@/lib/admin-auth";

/**
 * Keys that the admin UI is allowed to read/write via this endpoint.
 * Any other key sent in the PUT body is silently ignored.
 */
const ALLOWED_KEYS = new Set<string>([
  "restaurant_name",
  "tagline",
  "city",
  "country",
  "address",
  "map_query",
  "phone",
  "whatsapp",
  "email",
  "instagram",
  "facebook",
  "hours_lunch",
  "hours_dinner",
  "hours_bar",
  "hours_monday",
  "hero_headline",
  "hero_sub",
  "hero_desc",
  "about_heading",
  "google_rating",
  "facebook_rating",
  "happy_customers",
  // Security keys — writable (to change credentials), never readable.
  ADMIN_USERNAME_KEY,
  ADMIN_PASSWORD_KEY,
]);

/** Keys that must NEVER be returned by GET (sensitive). */
const REDACTED_KEYS = new Set<string>([ADMIN_USERNAME_KEY, ADMIN_PASSWORD_KEY]);

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const settings = await db.siteSetting.findMany();
  const map: Record<string, string> = {};
  for (const s of settings) {
    // Never expose sensitive keys (e.g. the admin password) to the client.
    if (REDACTED_KEYS.has(s.key)) continue;
    map[s.key] = s.value;
  }
  return NextResponse.json({ ok: true, data: map });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Sin datos" }, { status: 400 });
  }

  const entries = Object.entries(body).filter(
    ([k, v]) =>
      typeof k === "string" &&
      ALLOWED_KEYS.has(k) &&
      typeof v === "string"
  ) as [string, string][];

  // Skip empty admin_username / admin_password so the user can keep the
  // existing credentials by leaving the fields blank in the UI.
  const filtered = entries.filter(
    ([k, v]) =>
      !((k === ADMIN_PASSWORD_KEY || k === ADMIN_USERNAME_KEY) && !v.trim())
  );

  try {
    for (const [key, value] of filtered) {
      await db.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });
    }
  } catch (err) {
    console.error("[admin/settings] PUT error:", err);
    return NextResponse.json(
      { ok: false, error: "Error al guardar" },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true });
}
