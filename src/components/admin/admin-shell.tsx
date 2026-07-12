"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarClock,
  Beef,
  Images,
  Quote,
  Tag,
  Video,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservations", label: "Reservas", icon: CalendarClock },
  { href: "/admin/cuts", label: "Cortes", icon: Beef },
  { href: "/admin/gallery", label: "Galería", icon: Images },
  { href: "/admin/testimonials", label: "Testimonios", icon: Quote },
  { href: "/admin/pricing", label: "Precios", icon: Tag },
  { href: "/admin/videos", label: "Videos", icon: Video },
  { href: "/admin/settings", label: "Ajustes", icon: Settings },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1.5 px-3">
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all",
              active
                ? "bg-gold/10 text-gold border border-gold/30"
                : "text-cream/70 hover:text-gold hover:bg-gold/5 border border-transparent"
            )}
          >
            <Icon
              className={cn(
                "size-4 transition-colors",
                active ? "text-gold" : "text-cream/50 group-hover:text-gold"
              )}
            />
            <span className="font-sans tracking-wide">{item.label}</span>
            {active && (
              <motion.span
                layoutId="admin-active-dot"
                className="ml-auto size-1.5 rounded-full bg-gold"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 px-6 py-5">
      <div className="relative flex size-9 items-center justify-center rounded-md bg-gradient-to-br from-gold to-ember">
        <Flame className="size-5 text-charcoal" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-base font-semibold tracking-wide text-cream">
          Fogo de Chão
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-gold/70">
          Admin · Bolivia
        </span>
      </div>
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  async function handleLogout() {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast({ title: "Sesión cerrada", description: "Hasta pronto." });
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast({ title: "Error", description: "No se pudo cerrar sesión." });
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-gold/15 bg-charcoal/60">
        <Brand />
        <div className="gold-divider mb-4" />
        <NavLinks pathname={pathname} />
        <div className="mt-auto flex flex-col gap-2 p-3">
          <div className="gold-divider mb-3" />
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="justify-start gap-3 px-3 text-cream/70 hover:text-gold hover:bg-gold/5"
          >
            <Link href="/" target="_blank">
              <ExternalLink className="size-4" />
              Ver sitio
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="justify-start gap-3 px-3 text-cream/70 hover:text-ember hover:bg-ember/5"
          >
            <LogOut className="size-4" />
            Cerrar sesión
          </Button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar (mobile) */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-gold/15 bg-charcoal/80 backdrop-blur px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-gold to-ember">
              <Flame className="size-4 text-charcoal" />
            </div>
            <span className="font-display text-sm font-semibold tracking-wide text-cream">
              Fogo · Admin
            </span>
          </div>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Abrir menú">
                <Menu className="size-5 text-gold" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 border-r border-gold/15 bg-charcoal/95 p-0"
            >
              <SheetHeader className="px-0 pt-0">
                <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
              </SheetHeader>
              <Brand />
              <div className="gold-divider mb-4" />
              <NavLinks
                pathname={pathname}
                onNavigate={() => setMobileOpen(false)}
              />
              <div className="mt-auto flex flex-col gap-2 p-3">
                <div className="gold-divider mb-3" />
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-3 px-3 text-cream/70 hover:text-gold"
                >
                  <Link href="/" target="_blank" onClick={() => setMobileOpen(false)}>
                    <ExternalLink className="size-4" />
                    Ver sitio
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="justify-start gap-3 px-3 text-cream/70 hover:text-ember"
                >
                  <LogOut className="size-4" />
                  Cerrar sesión
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">{children}</main>
      </div>
    </div>
  );
}
