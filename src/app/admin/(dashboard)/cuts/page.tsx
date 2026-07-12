"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Beef, Plus, Pencil, Trash2, GripVertical, Eye, EyeOff } from "lucide-react";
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

type Cut = {
  id: string;
  name: string;
  origin: string;
  desc: string;
  img: string;
  order: number;
  visible: boolean;
};

type FormData = {
  name: string;
  origin: string;
  desc: string;
  img: string;
  order: number;
  visible: boolean;
};

const EMPTY: FormData = {
  name: "",
  origin: "",
  desc: "",
  img: "",
  order: 0,
  visible: true,
};

export default function AdminCuts() {
  const { items, loading, create, update, remove } = useAdminResource<Cut>("cuts");
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Cut | null>(null);
  const [form, setForm] = React.useState<FormData>(EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Cut | null>(null);

  function openNew() {
    setEditing(null);
    setForm({ ...EMPTY, order: items.length + 1 });
    setOpen(true);
  }

  function openEdit(c: Cut) {
    setEditing(c);
    setForm({
      name: c.name,
      origin: c.origin,
      desc: c.desc,
      img: c.img,
      order: c.order,
      visible: c.visible,
    });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.origin || !form.desc || !form.img) {
      toast({ title: "Completa todos los campos", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const ok = editing
        ? await update(editing.id, form)
        : await create(form);
      if (!ok) throw new Error();
      toast({
        title: editing ? "Corte actualizado" : "Corte creado",
      });
      setOpen(false);
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(c: Cut) {
    const ok = await remove(c.id);
    toast(
      ok
        ? { title: "Corte eliminado" }
        : { title: "Error al eliminar", variant: "destructive" }
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Carta"
        title="Cortes"
        description="Administra los cortes premium de la parrilla"
        action={
          <Button
            onClick={openNew}
            className="bg-gold text-charcoal hover:bg-gold/90"
          >
            <Plus className="size-4" />
            Nuevo corte
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-64 rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <Card className="bg-card/40 border border-gold/15 rounded-sm">
          <EmptyState icon={Beef} title="Sin cortes" description="Crea tu primer corte" />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.4 }}
            >
              <Card className="bg-card/40 border border-gold/15 rounded-sm overflow-hidden hover:border-gold/30 transition-colors py-0 gap-0">
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <Badge
                      variant="outline"
                      className="bg-charcoal/70 border-gold/30 text-gold backdrop-blur"
                    >
                      <GripVertical className="size-3" />
                      {c.order}
                    </Badge>
                  </div>
                  <div className="absolute top-2 right-2">
                    {c.visible ? (
                      <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        <Eye className="size-3" /> Visible
                      </Badge>
                    ) : (
                      <Badge className="bg-charcoal/70 text-cream/60 border border-gold/20">
                        <EyeOff className="size-3" /> Oculto
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-cream">
                        {c.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold/70">
                        {c.origin}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-gold"
                        onClick={() => openEdit(c)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-red-400"
                        onClick={() => setDeleteTarget(c)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-cream/60 line-clamp-3">{c.desc}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Form dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-gold/25 text-cream max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              {editing ? "Editar corte" : "Nuevo corte"}
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              {editing
                ? "Actualiza la información del corte"
                : "Agrega un nuevo corte a la carta"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Nombre
              </Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Picanha"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="origin" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Origen
              </Label>
              <Input
                id="origin"
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Corte principal"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="img" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                URL de imagen
              </Label>
              <Input
                id="img"
                value={form.img}
                onChange={(e) => setForm({ ...form, img: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="https://..."
              />
              {form.img && (
                <div className="mt-2 aspect-[4/3] overflow-hidden rounded border border-gold/15 bg-charcoal">
                  <img src={form.img} alt="preview" className="size-full object-cover" />
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Descripción
              </Label>
              <Textarea
                id="desc"
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream min-h-24"
                placeholder="Describe el corte, su sabor, preparación…"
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
                {saving ? "Guardando…" : editing ? "Guardar" : "Crear corte"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
        title="Eliminar corte"
        description={
          <>
            ¿Eliminar <span className="text-cream font-medium">{deleteTarget?.name}</span>? Esta acción no se puede deshacer.
          </>
        }
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
      />
    </div>
  );
}
