"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Tag, Plus, Pencil, Trash2, Eye, EyeOff, Star, Check } from "lucide-react";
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
import { cn } from "@/lib/utils";

type Tier = {
  id: string;
  name: string;
  price: string;
  per: string;
  hours: string;
  features: string; // JSON
  featured: boolean;
  order: number;
  visible: boolean;
};

type FormData = {
  name: string;
  price: string;
  per: string;
  hours: string;
  features: string; // textarea: one per line
  featured: boolean;
  order: number;
  visible: boolean;
};

const EMPTY: FormData = {
  name: "",
  price: "",
  per: "por persona",
  hours: "",
  features: "",
  featured: false,
  order: 0,
  visible: true,
};

function parseFeatures(s: string): string[] {
  return s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export default function AdminPricing() {
  const { items, loading, create, update, remove } =
    useAdminResource<Tier>("pricing");
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Tier | null>(null);
  const [form, setForm] = React.useState<FormData>(EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Tier | null>(null);

  function openNew() {
    setEditing(null);
    setForm({ ...EMPTY, order: items.length + 1 });
    setOpen(true);
  }
  function openEdit(t: Tier) {
    setEditing(t);
    let feats: string[] = [];
    try {
      feats = JSON.parse(t.features) as string[];
    } catch {
      feats = [];
    }
    setForm({
      name: t.name,
      price: t.price,
      per: t.per,
      hours: t.hours,
      features: feats.join("\n"),
      featured: t.featured,
      order: t.order,
      visible: t.visible,
    });
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.price || !form.per || !form.hours) {
      toast({ title: "Completa los campos obligatorios", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        price: form.price,
        per: form.per,
        hours: form.hours,
        features: parseFeatures(form.features),
        featured: form.featured,
        order: form.order,
        visible: form.visible,
      };
      const ok = editing ? await update(editing.id, payload) : await create(payload);
      if (!ok) throw new Error();
      toast({ title: editing ? "Plan actualizado" : "Plan creado" });
      setOpen(false);
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(t: Tier) {
    const ok = await remove(t.id);
    toast(
      ok
        ? { title: "Plan eliminado" }
        : { title: "Error al eliminar", variant: "destructive" }
    );
  }

  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Tarifas"
        title="Precios"
        description="Planes y tarifas de rodizio"
        action={
          <Button onClick={openNew} className="bg-gold text-charcoal hover:bg-gold/90">
            <Plus className="size-4" />
            Nuevo plan
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-80 rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <Card className="bg-card/40 border border-gold/15 rounded-sm">
          <EmptyState icon={Tag} title="Sin planes" />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((t, i) => {
            let feats: string[] = [];
            try {
              feats = JSON.parse(t.features) as string[];
            } catch {}
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.4 }}
              >
                <Card
                  className={cn(
                    "rounded-sm p-5 h-full relative",
                    t.featured
                      ? "bg-card/60 border-2 border-gold/50 ember-glow"
                      : "bg-card/40 border border-gold/15",
                    !t.visible && "opacity-60"
                  )}
                >
                  {t.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gold text-charcoal border border-gold gap-1">
                        <Star className="size-3 fill-charcoal" />
                        Destacado
                      </Badge>
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-2 mb-3 pt-1">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-cream">
                        {t.name}
                      </h3>
                      <p className="text-[11px] text-cream/50 mt-0.5">{t.hours}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-gold"
                        onClick={() => openEdit(t)}
                        aria-label={`Editar plan ${t.name}`}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-cream/60 hover:text-red-400"
                        onClick={() => setDeleteTarget(t)}
                        aria-label={`Eliminar plan ${t.name}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-display text-3xl font-bold text-gold-gradient">
                      {t.price}
                    </span>
                    <span className="text-xs text-cream/50">{t.per}</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    {feats.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-cream/75">
                        <Check className="size-4 text-gold shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3 border-t border-gold/10 flex items-center justify-between text-xs">
                    <span className="text-cream/40">#{t.order}</span>
                    {t.visible ? (
                      <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        <Eye className="size-3" /> Visible
                      </Badge>
                    ) : (
                      <Badge className="bg-charcoal/60 text-cream/60 border border-gold/20">
                        <EyeOff className="size-3" /> Oculto
                      </Badge>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Form */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-gold/25 text-cream sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              {editing ? "Editar plan" : "Nuevo plan"}
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              Define el plan y sus características
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Nombre del plan
              </Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Cena Rodizio"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="price" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Precio
                </Label>
                <Input
                  id="price"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="bg-background/60 border-gold/25 text-cream"
                  placeholder="Bs 320"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="per" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Unidad
                </Label>
                <Input
                  id="per"
                  value={form.per}
                  onChange={(e) => setForm({ ...form, per: e.target.value })}
                  className="bg-background/60 border-gold/25 text-cream"
                  placeholder="por persona"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hours" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Horario
              </Label>
              <Input
                id="hours"
                value={form.hours}
                onChange={(e) => setForm({ ...form, hours: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream"
                placeholder="Todas las noches · 19:00 – 22:00"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="features" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                Características (una por línea)
              </Label>
              <Textarea
                id="features"
                value={form.features}
                onChange={(e) => setForm({ ...form, features: e.target.value })}
                className="bg-background/60 border-gold/25 text-cream min-h-32 font-mono text-xs"
                placeholder={"Cortes premium ilimitados\nMarket Table completa\nPostre incluido"}
              />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2">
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
              <div className="flex items-center justify-between gap-2 pt-6">
                <Label htmlFor="featured" className="text-cream/80 text-xs uppercase tracking-[0.2em]">
                  Destacado
                </Label>
                <Switch
                  id="featured"
                  checked={form.featured}
                  onCheckedChange={(v) => setForm({ ...form, featured: v })}
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-6">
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
        title="Eliminar plan"
        description={
          <>
            ¿Eliminar el plan{" "}
            <span className="text-cream font-medium">{deleteTarget?.name}</span>?
          </>
        }
        onConfirm={() => deleteTarget && handleDelete(deleteTarget)}
      />
    </div>
  );
}
