import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { isAdminLoggedIn } from "@/lib/admin-auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"];

export async function POST(req: NextRequest) {
  // Auth check
  const ok = await isAdminLoggedIn(req);
  if (!ok) {
    return NextResponse.json({ ok: false, error: "No autorizado." }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "No se recibió ningún archivo." },
        { status: 400 }
      );
    }

    // Validate type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { ok: false, error: `Tipo no permitido: ${file.type}. Use JPG, PNG, WEBP o GIF.` },
        { status: 400 }
      );
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { ok: false, error: `Archivo demasiado grande (${(file.size / 1024 / 1024).toFixed(1)}MB). Máximo 8MB.` },
        { status: 400 }
      );
    }

    // Ensure upload dir exists
    if (!existsSync(UPLOAD_DIR)) {
      await mkdir(UPLOAD_DIR, { recursive: true });
    }

    // Generate a safe unique filename
    const ext = path.extname(file.name).toLowerCase() || `.${file.type.split("/")[1]}`;
    const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)
      ? ext
      : ".png";
    const base = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "imagen";
    const filename = `${base}-${Date.now()}${safeExt}`;
    const filepath = path.join(UPLOAD_DIR, filename);

    // Write the file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    // Return the public URL (relative path so it works behind the gateway)
    const url = `/uploads/${filename}`;

    return NextResponse.json({
      ok: true,
      url,
      filename,
      size: file.size,
      type: file.type,
    });
  } catch (err) {
    console.error("[upload POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Error al subir el archivo." },
      { status: 500 }
    );
  }
}
