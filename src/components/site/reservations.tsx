"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, User, Mail, Phone, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { STATIC_IMAGES } from "@/lib/content";
import type { SettingMap } from "@/lib/content";

const TIME_SLOTS = [
  "11:30", "12:00", "12:30", "13:00", "13:30", "14:00",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
];

const OCCASIONS = [
  "Cena romántica",
  "Cumpleaños",
  "Aniversario",
  "Negocios",
  "Reunión familiar",
  "Celebración especial",
  "Sin ocasión especial",
];

export function Reservations({ settings }: { settings?: SettingMap }) {
  const phone = settings?.phone ?? "+591 3 333 4444";
  const email = settings?.email ?? "reservas@fogodechao.bo";
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "",
    guests: "2", occasion: "", notes: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      toast({
        title: "Campos requeridos",
        description: "Completa nombre, contacto, fecha y hora.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: parseInt(form.guests, 10) }),
      });
      if (!res.ok) throw new Error("Request failed");
      setDone(true);
      toast({
        title: "Reserva recibida",
        description: `Nos pondremos en contacto para confirmar tu mesa para ${form.guests}.`,
      });
    } catch {
      toast({
        title: "No pudimos enviar la reserva",
        description: "Inténtalo nuevamente o escríbenos por WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setDone(false);
    setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "", notes: "" });
  };

  return (
    <section id="reservations" className="relative py-14 md:py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={STATIC_IMAGES.reservation}
          alt="Salón de Fogo de Chão"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/70" />
      </div>

      <div className="container mx-auto max-w-7xl px-5 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
                Reservaciones
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05] mb-7">
              Aparta tu lugar
              <span className="text-gold-gradient italic"> junto al fuego</span>
            </h2>

            <p className="text-cream/70 leading-relaxed mb-9 text-[15px] md:text-base max-w-lg">
              Las mesas rodizio vuelan, especialmente los fines de semana. Reserva con
              anticipación y deja que nuestros gaúchos te reciban como se merece.
            </p>

            <div className="space-y-4">
              {[
                { icon: Clock, label: "Almuerzo", value: settings?.hours_lunch ?? "Martes a Domingo · 11:30 – 14:30" },
                { icon: Clock, label: "Cena", value: settings?.hours_dinner ?? "Martes a Domingo · 19:00 – 22:00" },
                { icon: Phone, label: "Teléfono", value: phone },
                { icon: Mail, label: "Correo", value: email },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/25 bg-gold/5">
                    <row.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-cream/45">
                      {row.label}
                    </p>
                    <p className="text-cream/85 text-sm">{row.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="bg-card/80 backdrop-blur-xl border border-gold/25 rounded-sm p-7 md:p-9 ember-glow"
          >
            {done ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="h-20 w-20 rounded-full border-2 border-gold/50 bg-gold/10 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="h-10 w-10 text-gold" strokeWidth={1.5} />
                </motion.div>
                <h3 className="font-display text-3xl text-cream mb-3">¡Reserva recibida!</h3>
                <p className="text-cream/65 mb-7 max-w-sm">
                  Gracias {form.name.split(" ")[0]}. Nuestro equipo confirmará tu mesa para{" "}
                  <span className="text-gold">{form.guests}</span> personas el{" "}
                  <span className="text-gold">{form.date}</span> a las{" "}
                  <span className="text-gold">{form.time}</span>.
                </p>
                <Button
                  onClick={reset}
                  variant="outline"
                  className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold rounded-none"
                >
                  Hacer otra reserva
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center mb-6">
                  <h3 className="font-display text-2xl text-cream">Reservar una mesa</h3>
                  <p className="text-cream/50 text-xs mt-1">Confirmamos en menos de 2 horas</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Nombre completo" icon={<User className="h-4 w-4" />}>
                    <Input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Tu nombre"
                      className="bg-charcoal/60 border-gold/20 text-cream placeholder:text-cream/30 rounded-none focus-visible:border-gold"
                    />
                  </Field>
                  <Field label="Comensales" icon={<Users className="h-4 w-4" />}>
                    <Select value={form.guests} onValueChange={(v) => setForm({ ...form, guests: v })}>
                      <SelectTrigger className="bg-charcoal/60 border-gold/20 text-cream rounded-none">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-charcoal border-gold/20 text-cream rounded-none">
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                          <SelectItem key={n} value={String(n)}>{n} {n === 1 ? "persona" : "personas"}</SelectItem>
                        ))}
                        <SelectItem value="13">+12 (evento)</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Correo" icon={<Mail className="h-4 w-4" />}>
                    <Input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="tu@correo.com"
                      className="bg-charcoal/60 border-gold/20 text-cream placeholder:text-cream/30 rounded-none focus-visible:border-gold"
                    />
                  </Field>
                  <Field label="Teléfono" icon={<Phone className="h-4 w-4" />}>
                    <Input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+591 ..."
                      className="bg-charcoal/60 border-gold/20 text-cream placeholder:text-cream/30 rounded-none focus-visible:border-gold"
                    />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Fecha" icon={<Calendar className="h-4 w-4" />}>
                    <Input
                      type="date"
                      required
                      min={today}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="bg-charcoal/60 border-gold/20 text-cream placeholder:text-cream/30 rounded-none focus-visible:border-gold [color-scheme:dark]"
                    />
                  </Field>
                  <Field label="Hora" icon={<Clock className="h-4 w-4" />}>
                    <Select value={form.time} onValueChange={(v) => setForm({ ...form, time: v })}>
                      <SelectTrigger className="bg-charcoal/60 border-gold/20 text-cream rounded-none">
                        <SelectValue placeholder="Elige" />
                      </SelectTrigger>
                      <SelectContent className="bg-charcoal border-gold/20 text-cream rounded-none max-h-64">
                        {TIME_SLOTS.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field label="Ocasión (opcional)">
                  <Select value={form.occasion} onValueChange={(v) => setForm({ ...form, occasion: v })}>
                    <SelectTrigger className="bg-charcoal/60 border-gold/20 text-cream rounded-none">
                      <SelectValue placeholder="Selecciona una ocasión" />
                    </SelectTrigger>
                    <SelectContent className="bg-charcoal border-gold/20 text-cream rounded-none">
                      {OCCASIONS.map((o) => (
                        <SelectItem key={o} value={o}>{o}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Notas (opcional)">
                  <Textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Alergias, preferencias, silla para bebé..."
                    rows={3}
                    className="bg-charcoal/60 border-gold/20 text-cream placeholder:text-cream/30 rounded-none focus-visible:border-gold resize-none"
                  />
                </Field>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide py-6 rounded-none border border-gold/40 text-base disabled:opacity-60"
                >
                  {loading ? "Enviando..." : "Confirmar Reserva"}
                </Button>
                <p className="text-center text-cream/40 text-[11px]">
                  Al reservar aceptas nuestras políticas de cancelación (24h).
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-cream/55">
        {icon && <span className="text-gold/70">{icon}</span>}
        {label}
      </Label>
      {children}
    </div>
  );
}
