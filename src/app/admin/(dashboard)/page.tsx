"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarClock,
  CalendarCheck,
  CalendarX,
  CalendarDays,
  Beef,
  Images,
  Quote,
  ArrowUpRight,
  Video,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string | null;
  status: string;
  createdAt: string;
};

type Stats = {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
  today: number;
  cuts: number;
  gallery: number;
  testimonials: number;
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.05 },
  }),
};

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
  };
  const label: Record<string, string> = {
    pending: "Pendiente",
    confirmed: "Confirmada",
    cancelled: "Cancelada",
  };
  return (
    <Badge
      variant="outline"
      className={cn("border font-medium", map[status] ?? "")}
    >
      {label[status] ?? status}
    </Badge>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [recent, setRecent] = React.useState<Reservation[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        const [resvRes, cutsRes, galleryRes, testRes] = await Promise.all([
          fetch("/api/admin/reservations"),
          fetch("/api/admin/cuts"),
          fetch("/api/admin/gallery"),
          fetch("/api/admin/testimonials"),
        ]);
        const resv = resvRes.ok ? (await resvRes.json())?.data ?? [] : [];
        const cuts = cutsRes.ok ? (await cutsRes.json())?.data ?? [] : [];
        const gallery = galleryRes.ok ? (await galleryRes.json())?.data ?? [] : [];
        const test = testRes.ok ? (await testRes.json())?.data ?? [] : [];

        const today = new Date().toISOString().slice(0, 10);
        setStats({
          total: resv.length,
          pending: resv.filter((r: Reservation) => r.status === "pending").length,
          confirmed: resv.filter((r: Reservation) => r.status === "confirmed").length,
          cancelled: resv.filter((r: Reservation) => r.status === "cancelled").length,
          today: resv.filter((r: Reservation) => r.date === today).length,
          cuts: cuts.length,
          gallery: gallery.length,
          testimonials: test.length,
        });
        setRecent(resv.slice(0, 5));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = [
    {
      label: "Reservas totales",
      value: stats?.total ?? "—",
      icon: CalendarClock,
      tone: "gold",
    },
    {
      label: "Pendientes",
      value: stats?.pending ?? "—",
      icon: Clock,
      tone: "amber",
    },
    {
      label: "Confirmadas",
      value: stats?.confirmed ?? "—",
      icon: CalendarCheck,
      tone: "emerald",
    },
    {
      label: "Reservas hoy",
      value: stats?.today ?? "—",
      icon: CalendarDays,
      tone: "gold",
    },
    {
      label: "Cortes",
      value: stats?.cuts ?? "—",
      icon: Beef,
      tone: "ember",
    },
    {
      label: "Galería",
      value: stats?.gallery ?? "—",
      icon: Images,
      tone: "gold",
    },
    {
      label: "Testimonios",
      value: stats?.testimonials ?? "—",
      icon: Quote,
      tone: "amber",
    },
  ] as const;

  const toneClasses: Record<string, string> = {
    gold: "text-gold bg-gold/10 border-gold/25",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/25",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    ember: "text-ember bg-ember/10 border-ember/25",
  };

  const quickLinks = [
    { href: "/admin/reservations", label: "Reservas", icon: CalendarClock },
    { href: "/admin/cuts", label: "Cortes", icon: Beef },
    { href: "/admin/gallery", label: "Galería", icon: Images },
    { href: "/admin/testimonials", label: "Testimonios", icon: Quote },
    { href: "/admin/pricing", label: "Precios", icon: TrendingUp },
    { href: "/admin/videos", label: "Videos", icon: Video },
    { href: "/admin/settings", label: "Ajustes", icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-2">
            Panel · {new Date().toLocaleDateString("es-BO", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream tracking-wide">
            Dashboard
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-cream/50">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Sistema en línea
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="show"
            >
              <Card className="bg-card/40 border border-gold/15 rounded-sm py-5 gap-3 hover:border-gold/30 transition-colors">
                <div className="px-5 flex items-start justify-between">
                  <div className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-cream/50">
                      {c.label}
                    </span>
                    <span className="mt-1 font-display text-3xl font-semibold text-cream">
                      {loading ? (
                        <span className="inline-block size-7 rounded bg-gold/20 animate-pulse" />
                      ) : (
                        c.value
                      )}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-md border",
                      toneClasses[c.tone]
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent reservations + Quick links */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="xl:col-span-2"
        >
          <Card className="bg-card/40 border border-gold/15 rounded-sm">
            <div className="px-6 py-5 flex items-center justify-between border-b border-gold/10">
              <div>
                <h2 className="font-display text-xl font-semibold text-cream">
                  Reservas recientes
                </h2>
                <p className="text-xs text-cream/50 mt-0.5">
                  Últimas 5 reservas registradas
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-gold/30 text-cream hover:bg-gold/5 hover:text-gold"
              >
                <Link href="/admin/reservations">
                  Ver todas
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="p-2 overflow-x-auto">
              {loading ? (
                <div className="space-y-2 p-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-12 rounded bg-gold/5 animate-pulse"
                    />
                  ))}
                </div>
              ) : recent.length === 0 ? (
                <div className="p-10 text-center text-cream/40 text-sm">
                  <CalendarX className="size-8 mx-auto mb-2 opacity-50" />
                  Aún no hay reservas.
                </div>
              ) : (
                <Table className="min-w-[500px]">
                  <TableHeader>
                    <TableRow className="border-gold/10 hover:bg-transparent">
                      <TableHead className="text-cream/60">Cliente</TableHead>
                      <TableHead className="text-cream/60">Fecha</TableHead>
                      <TableHead className="text-cream/60">Hora</TableHead>
                      <TableHead className="text-cream/60">Comensales</TableHead>
                      <TableHead className="text-cream/60">Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recent.map((r) => (
                      <TableRow
                        key={r.id}
                        className="border-gold/5 hover:bg-gold/5/40"
                      >
                        <TableCell className="font-medium text-cream">
                          {r.name}
                        </TableCell>
                        <TableCell className="text-cream/70">{r.date}</TableCell>
                        <TableCell className="text-cream/70">{r.time}</TableCell>
                        <TableCell className="text-cream/70">
                          {r.guests}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={r.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="bg-card/40 border border-gold/15 rounded-sm">
            <div className="px-6 py-5 border-b border-gold/10">
              <h2 className="font-display text-xl font-semibold text-cream">
                Accesos rápidos
              </h2>
              <p className="text-xs text-cream/50 mt-0.5">
                Gestiona el contenido del sitio
              </p>
            </div>
            <div className="p-3 grid grid-cols-2 gap-2">
              {quickLinks.map((q) => {
                const Icon = q.icon;
                return (
                  <Link
                    key={q.href}
                    href={q.href}
                    className="group flex flex-col gap-2 rounded-sm border border-gold/10 bg-background/40 p-4 hover:border-gold/30 hover:bg-gold/5 transition-all"
                  >
                    <Icon className="size-5 text-gold/70 group-hover:text-gold transition-colors" />
                    <span className="text-sm font-medium text-cream/80 group-hover:text-cream">
                      {q.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
