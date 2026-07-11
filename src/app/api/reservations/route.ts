import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, date, time, guests, occasion, notes } = body;

    if (!name || !email || !phone || !date || !time) {
      return NextResponse.json(
        { ok: false, error: "Faltan campos requeridos." },
        { status: 400 }
      );
    }

    const guestCount = Number.parseInt(guests, 10);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      return NextResponse.json(
        { ok: false, error: "Número de comensales inválido." },
        { status: 400 }
      );
    }

    const reservation = await db.reservation.create({
      data: {
        name: String(name).slice(0, 120),
        email: String(email).slice(0, 160),
        phone: String(phone).slice(0, 40),
        date: String(date).slice(0, 20),
        time: String(time).slice(0, 10),
        guests: guestCount,
        occasion: occasion ? String(occasion).slice(0, 80) : null,
        notes: notes ? String(notes).slice(0, 600) : null,
        status: "pending",
      },
    });

    return NextResponse.json({ ok: true, id: reservation.id });
  } catch (err) {
    console.error("[reservations POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ ok: true, reservations });
  } catch (err) {
    console.error("[reservations GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
