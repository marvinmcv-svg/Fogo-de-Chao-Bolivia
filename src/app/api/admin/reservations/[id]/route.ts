import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const status = body?.status;
  if (!["pending", "confirmed", "cancelled"].includes(status)) {
    return NextResponse.json(
      { ok: false, error: "Estado inválido" },
      { status: 400 }
    );
  }
  const updated = await db.reservation.update({
    where: { id },
    data: { status },
  });
  return NextResponse.json({ ok: true, data: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  await db.reservation.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
