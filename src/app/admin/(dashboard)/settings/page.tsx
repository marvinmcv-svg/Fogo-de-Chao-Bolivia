"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Settings, Save, Building2, Phone, Clock, Sparkles, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PageHeader } from "@/components/admin/page-bits";

type SettingsMap = Record<string, string>;

type GroupDef = {
  id: string;
  label: string;
  icon: React.ElementType;
  keys: { key: string; label: string; placeholder?: string }[];
};

const GROUPS: GroupDef[] = [
  {
    id: "general",
    label: "General",
    icon: Building2,
    keys: [
      { key: "restaurant_name", label: "Nombre del restaurante" },
      { key: "tagline", label: "Eslogan" },
      { key: "city", label: "Ciudad" },
      { key: "country", label: "País" },
      { key: "address", label: "Dirección" },
      { key: "map_query", label: "Búsqueda en Google Maps (punto exacto)" },
    ],
  },
  {
    id: "contact",
    label: "Contacto",
    icon: Phone,
    keys: [
      { key: "phone", label: "Teléfono" },
      { key: "whatsapp", label: "WhatsApp" },
      { key: "email", label: "Email" },
      { key: "instagram", label: "Instagram" },
      { key: "facebook", label: "Facebook" },
    ],
  },
  {
    id: "hours",
    label: "Horarios",
    icon: Clock,
    keys: [
      { key: "hours_lunch", label: "Almuerzo" },
      { key: "hours_dinner", label: "Cena" },
      { key: "hours_bar", label: "Bar" },
      { key: "hours_monday", label: "Lunes" },
    ],
  },
  {
    id: "hero",
    label: "Hero / Inicio",
    icon: Sparkles,
    keys: [
      { key: "hero_headline", label: "Título principal" },
      { key: "hero_sub", label: "Subtítulo" },
      { key: "hero_desc", label: "Descripción" },
      { key: "about_heading", label: "Encabezado «Nosotros»" },
    ],
  },
  {
    id: "ratings",
    label: "Reseñas",
    icon: Star,
    keys: [
      { key: "google_rating", label: "Rating Google" },
      { key: "facebook_rating", label: "Rating Facebook" },
      { key: "happy_customers", label: "Clientes felices" },
    ],
  },
];

export default function AdminSettings() {
  const { toast } = useToast();
  const [settings, setSettings] = React.useState<SettingsMap>({});
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/settings");
        const data = await res.json();
        setSettings(data?.data ?? {});
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function update(key: string, value: string) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error();
      toast({ title: "Ajustes guardados", description: "Los cambios están activos." });
    } catch {
      toast({ title: "Error al guardar", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Gestión · Sistema" title="Ajustes" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded bg-gold/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gestión · Sistema"
        title="Ajustes"
        description="Edita toda la configuración del sitio en un solo lugar"
      />

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {GROUPS.map((g, idx) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <Card className="bg-card/40 border border-gold/15 rounded-sm p-5 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-gold/10 border border-gold/25">
                      <Icon className="size-4 text-gold" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-cream">
                        {g.label}
                      </h2>
                      <p className="text-[11px] text-cream/50">
                        {g.keys.length} campos
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {g.keys.map((k) => (
                      <div key={k.key} className="space-y-1.5">
                        <Label
                          htmlFor={k.key}
                          className="text-cream/70 text-[11px] uppercase tracking-[0.18em]"
                        >
                          {k.label}
                        </Label>
                        <Input
                          id={k.key}
                          value={settings[k.key] ?? ""}
                          onChange={(e) => update(k.key, e.target.value)}
                          placeholder={k.placeholder}
                          className="bg-background/60 border-gold/25 text-cream text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Security: admin password */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          <Card className="bg-card/40 border border-ember/20 rounded-sm p-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex size-9 items-center justify-center rounded-md bg-ember/15 border border-ember/30">
                <Settings className="size-4 text-ember" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-cream">
                  Seguridad
                </h2>
                <p className="text-[11px] text-cream/50">
                  Cambiar la contraseña de acceso admin
                </p>
              </div>
            </div>
            <div className="space-y-1.5 max-w-md">
              <Label
                htmlFor="admin_username"
                className="text-cream/70 text-[11px] uppercase tracking-[0.18em]"
              >
                Usuario admin (déjalo vacío para mantener el actual)
              </Label>
              <Input
                id="admin_username"
                type="text"
                value={settings["admin_username"] ?? ""}
                onChange={(e) => update("admin_username", e.target.value)}
                placeholder="Déjalo vacío para mantener el actual"
                autoComplete="username"
                className="bg-background/60 border-ember/30 text-cream"
              />
              <Label
                htmlFor="admin_password"
                className="text-cream/70 text-[11px] uppercase tracking-[0.18em] pt-2 block"
              >
                Contraseña admin (déjala vacía para mantener la actual)
              </Label>
              <Input
                id="admin_password"
                type="password"
                value={settings["admin_password"] ?? ""}
                onChange={(e) => update("admin_password", e.target.value)}
                placeholder="Déjala vacía para mantener la actual"
                autoComplete="new-password"
                className="bg-background/60 border-ember/30 text-cream"
              />
            </div>
          </Card>
        </motion.div>

        <div className="sticky bottom-4 flex justify-end z-10">
          <Button
            type="submit"
            disabled={saving}
            className="bg-gold text-charcoal hover:bg-gold/90 shadow-lg shadow-gold/20 px-6"
          >
            <Save className="size-4" />
            {saving ? "Guardando…" : "Guardar todos los cambios"}
          </Button>
        </div>
      </form>
    </div>
  );
}
