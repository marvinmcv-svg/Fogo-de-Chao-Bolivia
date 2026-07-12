import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const status = req.nextUrl.searchParams.get("status");
  const where = status ? { status } : {};
  const reservations = await db.reservation.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ ok: true, data: reservations });
}
