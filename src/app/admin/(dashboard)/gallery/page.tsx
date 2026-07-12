"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Images, Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  src: string;
  tag: string;
  span: string;
  order: number;
  visible: boolean;
};

type FormData = {
  src: string;
  tag: string;
  span: string;
  order: number;
  visible: boolean;
};

const EMPTY: FormData = {
  src: "",
  tag: "",
  span: "normal",
  order: 0,
  visible: true,
};

const spanClasses: Record<string, string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  normal: "",
};

export default function AdminGallery() {
  const { items, loading, create, update, remove } = useAdminResource<Item>("gallery");
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Item | null>(null);
  const [form, setForm] = React.useState<FormData>(EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Item | null>(null);

  function openNew() {
    setEditing(null);
    setForm({ ...EMPTY, order: items.length + 1 });
    setOpen(true);
  }
  function openEdit(it: Item) {
    setEditing(it);
    setForm({
      src: it.src,
      tag: it.tag,
      span: it.span,
      order: it.order,
      visible: it.visible,
    });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.src || !form.tag) {
      toast({ title: "URL y etiqueta son obligatorios", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const ok = editing ? await update(editing.id, form) : await create(form);
      if (!ok) throw new Error();
      toast({ title: editing ? "Imagen actualizada" : "Imagen añadida" });
      setOpen(false);
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(it: Item) {
    const ok = await remove(it.id);
    toast(
      ok
        ? { title: "Imagen eliminada" }
        : { title: "Error al eliminar", variant: "destructive" }
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Multimedia"
        title="Galería"
        description="Imágenes del mosaico de la página principal"
        action={
          <Button onClick={openNew} className="bg-gold text-charcoal hover:bg-gold/90">
            <Plus className="size-4" />
            Nueva imagen
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="aspect-square rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <Card className="bg-card/40 border border-gold/15 rounded-sm">
          <EmptyState icon={Images} title="Sin imágenes" description="Añade tu primera imagen" />
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((it, i) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.35 }}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-sm border border-gold/15 bg-charcoal",
                spanClasses[it.span]
              )}
            >
              <img
                src={it.src}
                alt={it.tag}
                className="size-full object-cover transition-transform group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-80" />
              <div className="absolute top-2 left-2 flex items-center gap-1.5">
                <Badge className="bg-charcoal/70 border border-gold/30 text-gold backdrop-blur">
                  {it.tag}
                </Badge>
                <Badge className="bg-charcoal/70 border border-gold/20 text-cream/70 backdrop-blur capitalize">
                  {it.span}
                </Badge>
              </div>
              <div className="absolute top-2 right-2">
                {it.visible ? (
                  <Eye className="size-4 text-gold bg-charcoal/60 rounded p-0.5 backdrop-blur" />
                ) : (
                  <EyeOff className="size-4 text-cream/50 bg-charcoal/60 rounded p-0.5 backdrop-blur" />
                )}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-2 flex items-center justify-between gap-2">
                <span className="text-[10px] text-cream/60">#{it.order}</span>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="size-7 text-cream/70 hover:text-gold hover:bg-charcoal/80"
                    onClick={() => openEdit(it)}
                  >
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="size-7 text-cream/70 hover:text-red-400 hover:bg-charcoal/80"
                    onClick={() => setDeleteTarget(it)}
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Form */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-gold/25 text-cream max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              {editing ? "Editar imagen" : "Nueva imagen"}
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              Configura los datos de la imagen de galería
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="src" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                URL de imagen
              </Label>
              <Input
                id="src"
                value={form.src}
                onChange={(e) => setForm({ ...form, src: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="https://..."
              />
              {form.src && (
                <div className="mt-2 aspect-video overflow-hidden rounded border border-gold/15 bg-charcoal">
                  <img src={form.src} alt="preview" className="size-full object-cover" />
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tag" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Etiqueta
              </Label>
              <Input
                id="tag"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Parrilla, Fuego, Carving…"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Disposición
                </Label>
                <Select
                  value={form.span}
                  onValueChange={(v) => setForm({ ...form, span: v })}
                >
                  <SelectTrigger className="w-full bg-background/60 border-gold/25 text-cream">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="tall">Alta (tall)</SelectItem>
                    <SelectItem value="wide">Ancha (wide)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
            </div>
            <div className="flex items-center justify-between gap-3 pt-2">
              <Label htmlFor="visible" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Visible
              </Label>
              <Switch
                id="visible"
                checked={form.visible}
                onCheckedChange={(v) => setForm({ ...form, visible: v })}
              />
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
                {saving ? "Guardando…" : editing ? "Guardar" : "Añadir"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
        title="Eliminar imagen"
        description={
          <>
            ¿Eliminar la imagen <span className="text-cream font-medium">{deleteTarget?.tag}</span>?
          </>
        }
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
      />
    </div>
  );
}
