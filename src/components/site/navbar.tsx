"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SettingMap } from "@/lib/content";

const NAV_LINKS = [
  { href: "#about", label: "Tradición" },
  { href: "#experience", label: "Experiencia" },
  { href: "#cuts", label: "Cortes" },
  { href: "#videos", label: "Videos" },
  { href: "#gallery", label: "Galería" },
  { href: "#visit", label: "Visítanos" },
];

export function Navbar({ settings }: { settings?: SettingMap }) {
  const cityName = settings?.city ?? "Santa Cruz · Bolivia";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/85 backdrop-blur-xl border-b border-gold/15 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="container mx-auto max-w-7xl px-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="relative">
              <Flame className="h-7 w-7 text-gold transition-transform group-hover:scale-110" strokeWidth={1.5} />
              <span className="absolute inset-0 blur-md text-ember opacity-60">
                <Flame className="h-7 w-7" strokeWidth={1.5} />
              </span>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-wide text-cream">
                Fogo de Chão
              </span>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold/80 mt-0.5">
                Bolivia
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-cream/80 hover:text-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button
              asChild
              size="sm"
              className="bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide px-6 rounded-none border border-gold/40 ember-glow"
            >
              <a href="#reservations">Reservar Mesa</a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-cream"
            aria-label="Menú"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-charcoal/98 backdrop-blur-xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-7">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display text-3xl text-cream hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-4"
              >
                <Button
                  asChild
                  className="bg-gold text-charcoal hover:bg-gold/90 px-8 py-3 rounded-none text-base"
                  onClick={() => setOpen(false)}
                >
                  <a href="#reservations">Reservar Mesa</a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
