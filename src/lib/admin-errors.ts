import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

/**
 * Unified error handler for admin API route handlers.
 * Maps Prisma errors (e.g. P2025 record-not-found) to clean 404s and logs
 * unexpected errors server-side. Always returns a JSON response.
 */
export function handleRouteError(err: unknown, context = "admin") {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      // Record not found — common for PATCH/DELETE on stale IDs.
      return NextResponse.json(
        { ok: false, error: "No encontrado" },
        { status: 404 }
      );
    }
    console.error(`[${context}] Prisma error:`, err.code, err.message);
    return NextResponse.json(
      { ok: false, error: "Error de base de datos" },
      { status: 500 }
    );
  }
  console.error(`[${context}] unexpected error:`, err);
  return NextResponse.json(
    { ok: false, error: "Error interno" },
    { status: 500 }
  );
}
