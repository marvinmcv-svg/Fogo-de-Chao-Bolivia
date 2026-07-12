import { NextRequest, NextResponse } from "next/server";
import {
  validateAdminCredentials,
  ADMIN_COOKIE,
  deriveCookieValue,
} from "@/lib/admin-auth";

const SEVEN_DAYS_SECONDS = 60 * 60 * 24 * 7;

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
    // Only set secure in production (HTTPS). Dev runs on HTTP.
    secure: process.env.NODE_ENV === "production",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const username = body?.username;
    const password = body?.password;

    if (!username || typeof username !== "string") {
      return NextResponse.json(
        { ok: false, error: "Usuario requerido" },
        { status: 400 }
      );
    }
    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { ok: false, error: "Contraseña requerida" },
        { status: 400 }
      );
    }

    const valid = await validateAdminCredentials(username, password);
    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "Usuario o contraseña incorrectos" },
        { status: 401 }
      );
    }

    // Store a deterministic, non-reversible value derived from the credentials
    // so the server can verify the cookie later without revealing them.
    const cookieValue = deriveCookieValue(username, password);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, cookieValue, cookieOptions(SEVEN_DAYS_SECONDS));
    return res;
  } catch (err) {
    console.error("[admin/auth] login error:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  // Clear the cookie by setting maxAge=0 and an empty value.
  res.cookies.set(ADMIN_COOKIE, "", cookieOptions(0));
  return res;
}
