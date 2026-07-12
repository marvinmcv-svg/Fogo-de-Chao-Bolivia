"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Quote, Plus, Pencil, Trash2, Star, Eye, EyeOff } from "lucide-react";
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

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
  order: number;
  visible: boolean;
};

type FormData = {
  quote: string;
  name: string;
  role: string;
  rating: number;
  order: number;
  visible: boolean;
};

const EMPTY: FormData = {
  quote: "",
  name: "",
  role: "",
  rating: 5,
  order: 0,
  visible: true,
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={
            i <= rating
              ? "size-3.5 fill-gold text-gold"
              : "size-3.5 text-cream/20"
          }
        />
      ))}
    </div>
  );
}

export default function AdminTestimonials() {
  const { items, loading, create, update, remove } =
    useAdminResource<Testimonial>("testimonials");
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Testimonial | null>(null);
  const [form, setForm] = React.useState<FormData>(EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Testimonial | null>(null);

  function openNew() {
    setEditing(null);
    setForm({ ...EMPTY, order: items.length + 1 });
    setOpen(true);
  }
  function openEdit(t: Testimonial) {
    setEditing(t);
    setForm({
      quote: t.quote,
      name: t.name,
      role: t.role,
      rating: t.rating,
      order: t.order,
      visible: t.visible,
    });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.quote || !form.name || !form.role) {
      toast({ title: "Completa todos los campos", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const ok = editing ? await update(editing.id, form) : await create(form);
      if (!ok) throw new Error();
      toast({ title: editing ? "Testimonio actualizado" : "Testimonio creado" });
      setOpen(false);
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(t: Testimonial) {
    const ok = await remove(t.id);
    toast(
      ok
        ? { title: "Testimonio eliminado" }
        : { title: "Error al eliminar", variant: "destructive" }
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Voces"
        title="Testimonios"
        description="Reseñas y opiniones de clientes"
        action={
          <Button onClick={openNew} className="bg-gold text-charcoal hover:bg-gold/90">
            <Plus className="size-4" />
            Nuevo testimonio
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <Card className="bg-card/40 border border-gold/15 rounded-sm">
          <EmptyState icon={Quote} title="Sin testimonios" />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.4 }}
            >
              <Card className="bg-card/40 border border-gold/15 rounded-sm p-5 h-full hover:border-gold/30 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <Quote className="size-6 text-gold/40 shrink-0" />
                  <div className="flex items-center gap-2">
                    {t.visible ? (
                      <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        <Eye className="size-3" /> Visible
                      </Badge>
                    ) : (
                      <Badge className="bg-charcoal/60 text-cream/60 border border-gold/20">
                        <EyeOff className="size-3" /> Oculto
                      </Badge>
                    )}
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-gold"
                        onClick={() => openEdit(t)}
                        aria-label={`Editar testimonio de ${t.name}`}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-red-400"
                        onClick={() => setDeleteTarget(t)}
                        aria-label={`Eliminar testimonio de ${t.name}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-cream/80 italic font-serif leading-relaxed line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-gold/10 pt-3">
                  <div>
                    <div className="text-sm font-medium text-cream">{t.name}</div>
                    <div className="text-[11px] text-cream/50">{t.role}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stars rating={t.rating} />
                    <span className="text-[10px] text-cream/40">#{t.order}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Form */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-gold/25 text-cream sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              {editing ? "Editar testimonio" : "Nuevo testimonio"}
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              Captura la experiencia del cliente
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="quote" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Cita
              </Label>
              <Textarea
                id="quote"
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream min-h-28 font-serif"
                placeholder="La mejor experiencia…"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Nombre
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-background/60 border-gold/25 text-cream"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="role" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Rol
                </Label>
                <Input
                  id="role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="bg-background/60 border-gold/25 text-cream"
                  placeholder="Foodie · Santa Cruz"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Calificación
              </Label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setForm({ ...form, rating: i })}
                    className="p-1"
                    aria-label={`${i} estrellas`}
                  >
                    <Star
                      className={
                        i <= form.rating
                          ? "size-7 fill-gold text-gold"
                          : "size-7 text-cream/25 hover:text-gold/50"
                      }
                    />
                  </button>
                ))}
              </div>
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
        title="Eliminar testimonio"
        description={
          <>
            ¿Eliminar el testimonio de{" "}
            <span className="text-cream font-medium">{deleteTarget?.name}</span>?
          </>
        }
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
      />
    </div>
  );
}
