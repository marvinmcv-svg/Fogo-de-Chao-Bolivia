import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";
import { db } from "@/lib/db";

export const ADMIN_COOKIE = "fogo_admin";
export const ADMIN_PASSWORD_KEY = "admin_password";
export const ADMIN_USERNAME_KEY = "admin_username";

/**
 * Read a setting value from SiteSetting by key.
 */
async function getSetting(key: string): Promise<string | null> {
  const setting = await db.siteSetting.findUnique({
    where: { key },
  });
  return setting?.value ?? null;
}

/**
 * Compute the deterministic cookie value we expect for a given username+password.
 * We store SHA-256(username + ":" + password) on the client so that:
 *   1. The cookie value is not the plaintext credentials.
 *   2. We can verify the cookie without keeping a separate session table.
 *   3. Changing either the username OR password in DB invalidates all old cookies.
 *
 * Note: this is HMAC-style derivation, not a session token. If you need true
 * session revocation, switch to a server-side session table.
 */
export function deriveCookieValue(username: string, password: string): string {
  return createHash("sha256")
    .update(`${username}:${password}`, "utf8")
    .digest("hex");
}

/**
 * Constant-time string equality. Returns false if lengths differ (after a
 * dummy compare to avoid leaking length info via timing).
 */
function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    // Still perform a compare to keep timing roughly constant.
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

/**
 * Extract the fogo_admin cookie value from a cookie header.
 * Returns the cookie value or null if not present.
 */
function readAdminCookie(cookieHeader: string): string | null {
  const parts = cookieHeader.split(";");
  for (const raw of parts) {
    const c = raw.trim();
    if (c.startsWith(`${ADMIN_COOKIE}=`)) {
      return decodeURIComponent(c.slice(ADMIN_COOKIE.length + 1));
    }
  }
  return null;
}

/**
 * Check if the incoming Request is from an authenticated admin.
 * Uses the cookie on the Request object (for API route handlers).
 *
 * Security: verifies that the cookie value equals the SHA-256 of
 * (storedUsername:storedPassword) using constant-time comparison.
 * Cookie presence alone is NOT sufficient.
 */
export async function isAdminLoggedIn(req: Request): Promise<boolean> {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const cookieValue = readAdminCookie(cookieHeader);
  if (!cookieValue) return false;

  const storedUsername = await getSetting(ADMIN_USERNAME_KEY);
  const storedPassword = await getSetting(ADMIN_PASSWORD_KEY);
  if (!storedUsername || !storedPassword) return false;

  const expected = deriveCookieValue(storedUsername, storedPassword);
  return safeEqual(cookieValue, expected);
}

/**
 * Check auth from a server component / route using next/headers cookies().
 * Next.js 15+ — cookies() is async.
 */
export async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(ADMIN_COOKIE);
  if (!cookie?.value) return false;

  const storedUsername = await getSetting(ADMIN_USERNAME_KEY);
  const storedPassword = await getSetting(ADMIN_PASSWORD_KEY);
  if (!storedUsername || !storedPassword) return false;

  const expected = deriveCookieValue(storedUsername, storedPassword);
  return safeEqual(cookie.value, expected);
}

/**
 * Validate a candidate username + password against the stored credentials.
 * Uses constant-time comparison to mitigate timing attacks.
 */
export async function validateAdminCredentials(
  candidateUsername: string,
  candidatePassword: string
): Promise<boolean> {
  const storedUsername = await getSetting(ADMIN_USERNAME_KEY);
  const storedPassword = await getSetting(ADMIN_PASSWORD_KEY);
  if (!storedUsername || !storedPassword) return false;
  return (
    safeEqual(candidateUsername, storedUsername) &&
    safeEqual(candidatePassword, storedPassword)
  );
}
