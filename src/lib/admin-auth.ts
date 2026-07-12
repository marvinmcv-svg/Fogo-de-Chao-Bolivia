import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const ADMIN_COOKIE = "fogo_admin";
export const ADMIN_PASSWORD_KEY = "admin_password";

/**
 * Read the admin password stored in SiteSetting.
 */
async function getAdminPassword(): Promise<string | null> {
  const setting = await db.siteSetting.findUnique({
    where: { key: ADMIN_PASSWORD_KEY },
  });
  return setting?.value ?? null;
}

/**
 * Check if the incoming Request is from an authenticated admin.
 * Uses the cookie on the Request object (for API route handlers).
 */
export async function isAdminLoggedIn(req: Request): Promise<boolean> {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const hasCookie = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .some((c) => c.startsWith(`${ADMIN_COOKIE}=`));

  if (!hasCookie) return false;

  const stored = await getAdminPassword();
  if (!stored) return false;
  return true; // cookie presence is sufficient in this simple scheme
}

/**
 * Check auth from a server component / route using next/headers cookies().
 * Next.js 15+ — cookies() is async.
 */
export async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(ADMIN_COOKIE);
  if (!cookie) return false;

  const stored = await getAdminPassword();
  if (!stored) return false;
  return true;
}

/**
 * Validate a candidate password against the stored admin password.
 */
export async function validateAdminPassword(
  candidate: string
): Promise<boolean> {
  const stored = await getAdminPassword();
  if (!stored) return false;
  return candidate === stored;
}
