"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SettingMap } from "@/lib/content";

export function Location({ settings }: { settings?: SettingMap }) {
  const address = settings?.address ?? "4to Anillo San Martín, Santa Cruz de la Sierra, Bolivia";
  const phone = settings?.phone ?? "+591 3 333 4444";
  const email = settings?.email ?? "reservas@fogodechao.bo";
  const whatsapp = settings?.whatsapp ?? "+591 700 00000";

  const hours = [
    { label: "Almuerzo Rodizio", time: settings?.hours_lunch ?? "Martes – Domingo · 11:30 – 14:30" },
    { label: "Cena Rodizio", time: settings?.hours_dinner ?? "Martes – Domingo · 19:00 – 22:00" },
    { label: "Bar Lounge", time: settings?.hours_bar ?? "Todas las noches · 18:00 – 00:00" },
    { label: "Lunes", time: settings?.hours_monday ?? "Cerrado" },
  ];

  const mapQuery = settings?.map_query ?? "Fogo de Chão Santa Cruz de la Sierra Ventura Mall Boulevard Gastronómico";
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <section id="visit" className="relative py-14 md:py-24 lg:py-32 bg-card/30">
      <div className="container mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
              Visítanos
            </span>
            <span className="h-px w-10 bg-gold/60" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05]"
          >
            En el corazón de
            <span className="text-gold-gradient italic"> Santa Cruz</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-3 relative overflow-hidden rounded-sm border border-gold/20 min-h-[420px]"
          >
            <iframe
              src={mapSrc}
              title="Ubicación Fogo de Chão Bolivia"
              className="w-full h-full min-h-[420px] grayscale-[0.4] contrast-110"
              style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.6)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <InfoCard icon={MapPin} title="Dirección">
              <p className="text-cream/75 text-sm leading-relaxed">{address}</p>
            </InfoCard>

            <InfoCard icon={Clock} title="Horarios">
              <ul className="space-y-2 mt-1">
                {hours.map((h) => (
                  <li key={h.label} className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-gold/80 text-xs tracking-[0.2em] uppercase">
                      {h.label}
                    </span>
                    <span className="text-cream/70 text-right">{h.time}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard icon={Phone} title="Contacto">
              <div className="space-y-1.5 text-sm">
                <a href={`tel:${phone}`} className="block text-cream/75 hover:text-gold transition-colors">
                  {phone}
                </a>
                <a href={`mailto:${email}`} className="block text-cream/75 hover:text-gold transition-colors">
                  {email}
                </a>
              </div>
            </InfoCard>

            <div className="grid grid-cols-2 gap-3 mt-1">
              <Button
                asChild
                className="bg-gold text-charcoal hover:bg-gold/90 rounded-none py-5 border border-gold/40"
              >
                <a href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold rounded-none py-5"
              >
                <a href={`tel:${phone}`} className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Llamar
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card/50 border border-gold/15 rounded-sm p-5">
      <div className="flex items-center gap-3 mb-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-gold/25 bg-gold/5">
          <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
        </span>
        <h3 className="font-display text-lg text-cream">{title}</h3>
      </div>
      {children}
    </div>
  );
}
