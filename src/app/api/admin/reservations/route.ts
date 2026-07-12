import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

const VALID_STATUSES = new Set(["pending", "confirmed", "cancelled"]);

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const status = req.nextUrl.searchParams.get("status");
  const where = status && VALID_STATUSES.has(status) ? { status } : {};
  try {
    const reservations = await db.reservation.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, data: reservations });
  } catch (err) {
    return handleRouteError(err, "admin/reservations");
  }
}
