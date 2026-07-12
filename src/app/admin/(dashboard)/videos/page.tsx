"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Video, Plus, Pencil, Trash2, Eye, EyeOff, Film } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAdminResource } from "@/components/admin/use-admin-resource";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { PageHeader, EmptyState } from "@/components/admin/page-bits";

type VideoItem = {
  id: string;
  title: string;
  src: string;
  poster: string;
  desc?: string | null;
  order: number;
  visible: boolean;
};

type FormData = {
  title: string;
  src: string;
  poster: string;
  desc: string;
  order: number;
  visible: boolean;
};

const EMPTY: FormData = {
  title: "",
  src: "",
  poster: "",
  desc: "",
  order: 0,
  visible: true,
};

export default function AdminVideos() {
  const { items, loading, create, update, remove } =
    useAdminResource<VideoItem>("videos");
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<VideoItem | null>(null);
  const [form, setForm] = React.useState<FormData>(EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<VideoItem | null>(null);

  function openNew() {
    setEditing(null);
    setForm({ ...EMPTY, order: items.length + 1 });
    setOpen(true);
  }
  function openEdit(v: VideoItem) {
    setEditing(v);
    setForm({
      title: v.title,
      src: v.src,
      poster: v.poster,
      desc: v.desc ?? "",
      order: v.order,
      visible: v.visible,
    });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title || !form.src || !form.poster) {
      toast({ title: "Completa título, video y poster", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        src: form.src,
        poster: form.poster,
        desc: form.desc || null,
        order: form.order,
        visible: form.visible,
      };
      const ok = editing ? await update(editing.id, payload) : await create(payload);
      if (!ok) throw new Error();
      toast({ title: editing ? "Video actualizado" : "Video creado" });
      setOpen(false);
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(v: VideoItem) {
    const ok = await remove(v.id);
    toast(
      ok
        ? { title: "Video eliminado" }
        : { title: "Error al eliminar", variant: "destructive" }
    );
  }

  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Multimedia"
        title="Videos"
        description="Videos showcase del fuego y la parrilla"
        action={
          <Button onClick={openNew} className="bg-gold text-charcoal hover:bg-gold/90">
            <Plus className="size-4" />
            Nuevo video
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-video rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <Card className="bg-card/40 border border-gold/15 rounded-sm">
          <EmptyState icon={Video} title="Sin videos" />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.4 }}
            >
              <Card className="bg-card/40 border border-gold/15 rounded-sm overflow-hidden hover:border-gold/30 transition-colors py-0 gap-0">
                <div className="relative aspect-video bg-charcoal overflow-hidden group">
                  <img
                    src={v.poster}
                    alt={v.title}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-charcoal/30">
                    <div className="size-12 rounded-full bg-gold/90 flex items-center justify-center ember-glow">
                      <Film className="size-5 text-charcoal" />
                    </div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-charcoal/70 border border-gold/30 text-gold backdrop-blur">
                      #{v.order}
                    </Badge>
                  </div>
                  <div className="absolute top-2 right-2">
                    {v.visible ? (
                      <Eye className="size-4 text-gold bg-charcoal/60 rounded p-0.5 backdrop-blur" />
                    ) : (
                      <EyeOff className="size-4 text-cream/50 bg-charcoal/60 rounded p-0.5 backdrop-blur" />
                    )}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-cream">
                      {v.title}
                    </h3>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-gold"
                        onClick={() => openEdit(v)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-red-400"
                        onClick={() => setDeleteTarget(v)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                  {v.desc && (
                    <p className="text-xs text-cream/60 line-clamp-2">{v.desc}</p>
                  )}
                  <p className="text-[10px] text-cream/40 truncate font-mono">
                    {v.src}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Form */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-gold/25 text-cream max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              {editing ? "Editar video" : "Nuevo video"}
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              Configura el video y su miniatura
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Título
              </Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Fuego & Brasas"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="src" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                URL del video (.mp4 o ruta /videos/…)
              </Label>
              <Input
                id="src"
                value={form.src}
                onChange={(e) => setForm({ ...form, src: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="/videos/grill-1.mp4"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="poster" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                URL del poster (miniatura)
              </Label>
              <Input
                id="poster"
                value={form.poster}
                onChange={(e) => setForm({ ...form, poster: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="https://…"
              />
              {form.poster && (
                <div className="mt-2 aspect-video overflow-hidden rounded border border-gold/15 bg-charcoal">
                  <img src={form.poster} alt="preview" className="size-full object-cover" />
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Descripción (opcional)
              </Label>
              <Textarea
                id="desc"
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream min-h-20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="order" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Orden
                </Label>
                <Input
                  id="order"
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  className="bg-background/60 border-gold/25 text-cream"
                />
              </div>
              <div className="flex items-center justify-between gap-3 pt-6">
                <Label htmlFor="visible" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Visible
                </Label>
                <Switch
                  id="visible"
                  checked={form.visible}
                  onCheckedChange={(v) => setForm({ ...form, visible: v })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="border-gold/30 text-cream"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="bg-gold text-charcoal hover:bg-gold/90"
              >
                {saving ? "Guardando…" : editing ? "Guardar" : "Crear"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
        title="Eliminar video"
        description={
          <>
            ¿Eliminar el video{" "}
            <span className="text-cream font-medium">{deleteTarget?.title}</span>?
          </>
        }
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
      />
    </div>
  );
}
