"use client";

import * as React from "react";
import { Upload, Link as LinkIcon, X, Check, Loader2, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

/**
 * Image field with two modes:
 *  1. Paste a URL (default).
 *  2. Upload a file from disk (saved to /uploads via /api/admin/upload).
 *
 * The uploaded file's URL replaces the value, so it works seamlessly
 * with the existing CRUD forms.
 */
export function ImageUpload({ value, onChange, label = "Imagen", className }: ImageUploadProps) {
  const [mode, setMode] = React.useState<"url" | "upload">("url");
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Error al subir la imagen.");
        return;
      }
      onChange(data.url);
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.2em] text-cream/55">
          {label}
        </span>
        <div className="flex items-center gap-1 text-[10px]">
          <button
            type="button"
            onClick={() => setMode("url")}
            className={cn(
              "inline-flex items-center gap-1 px-2 py-1 rounded-sm transition-colors",
              mode === "url"
                ? "bg-gold/15 text-gold"
                : "text-cream/50 hover:text-cream/80"
            )}
          >
            <LinkIcon className="size-3" /> URL
          </button>
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={cn(
              "inline-flex items-center gap-1 px-2 py-1 rounded-sm transition-colors",
              mode === "upload"
                ? "bg-gold/15 text-gold"
                : "text-cream/50 hover:text-cream/80"
            )}
          >
            <Upload className="size-3" /> Subir
          </button>
        </div>
      </div>

      {/* Preview */}
      {value ? (
        <div className="relative group rounded-sm overflow-hidden border border-gold/20 h-32 bg-charcoal/50">
          <img
            src={value}
            alt="Vista previa"
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.opacity = "0.3";
            }}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1.5 right-1.5 size-6 rounded-full bg-charcoal/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-red-900/60 hover:border-red-500/50 transition-colors"
            aria-label="Quitar imagen"
          >
            <X className="size-3.5" />
          </button>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/90 to-transparent p-1.5">
            <p className="text-[9px] text-cream/60 truncate font-mono">{value}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-32 rounded-sm border border-dashed border-gold/20 bg-charcoal/30 text-cream/40">
          <ImageIcon className="size-6 mb-1.5" strokeWidth={1} />
          <span className="text-[10px] uppercase tracking-wider">Sin imagen</span>
        </div>
      )}

      {/* Input area */}
      {mode === "url" ? (
        <input
          type="url"
          value={value.startsWith("/uploads/") ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... o pega el link de tu Instagram"
          className="w-full bg-charcoal/60 border border-gold/20 text-cream placeholder:text-cream/30 rounded-sm px-3 py-2 text-sm focus-visible:outline-none focus-visible:border-gold"
        />
      ) : (
        <div className="space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold rounded-sm px-3 py-2.5 text-sm font-medium transition-colors disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Subiendo...
              </>
            ) : (
              <>
                <Upload className="size-4" />
                Elegir archivo
              </>
            )}
          </button>
          <p className="text-[10px] text-cream/40 text-center">
            JPG, PNG, WEBP o GIF · máximo 8MB
          </p>
        </div>
      )}

      {error && (
        <p className="text-[11px] text-red-400 flex items-center gap-1.5">
          <X className="size-3" /> {error}
        </p>
      )}
      {value && !error && mode === "upload" && value.startsWith("/uploads/") && (
        <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
          <Check className="size-3" /> Imagen subida correctamente
        </p>
      )}
    </div>
  );
}
