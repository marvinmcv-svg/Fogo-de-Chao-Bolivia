"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, UtensilsCrossed, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SettingMap } from "@/lib/content";
import { Counter } from "@/components/site/counter";

const HERO_VIDEO = "/videos/hero-rodizio.mp4";
const HERO_POSTER = "/videos/hero-rodizio-poster.jpg";

export function Hero({ settings }: { settings?: SettingMap }) {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const headline = settings?.hero_headline ?? "Fogo de Chão";
  const sub = settings?.hero_sub ?? "El ritual del fuego. El arte del churrasco.";
  const desc =
    settings?.hero_desc ??
    "Rodizio brasileño en el corazón de Santa Cruz de la Sierra. Cortes premium tallados al momento por gaúchos, brasas vivas, hospitalidad sin límites.";
  const city = settings?.city ?? "Santa Cruz · Bolivia";

  // Split headline for the gradient word treatment
  const headlineParts = headline.split(" ");
  const lastWord = headlineParts.pop() ?? "";
  const firstPart = headlineParts.join(" ");

  return (
    <section id="top" className="relative w-full overflow-hidden grain bg-charcoal lg:min-h-screen">
      {/* ─────────── MOBILE: video on top (own space), copy below on solid bg ─────────── */}
      <div className="lg:hidden relative">
        {/* Video block — fills its own container, NO copy on top */}
        <div className="relative w-full h-[58vh] min-h-[420px] overflow-hidden">
          <video
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
          {/* Minimal top fade for navbar legibility only */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-charcoal/30 pointer-events-none" />
          {/* Eyebrow tag floating at top */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-charcoal/60 backdrop-blur-sm border border-gold/30 px-3 py-1.5 rounded-sm"
          >
            <Flame className="h-3.5 w-3.5 text-ember animate-flicker" strokeWidth={1.5} />
            <span className="text-[9px] tracking-[0.35em] uppercase text-gold">Rodizio Brasileño</span>
          </motion.div>
        </div>

        {/* Copy block — on solid charcoal, fully readable, video unobstructed above */}
        <div className="relative px-5 pt-7 pb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-medium text-cream leading-[0.95] text-[clamp(2.5rem,13vw,4rem)] tracking-tight"
          >
            {firstPart}{" "}
            <span className="text-gold-gradient italic">{lastWord}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-3 font-serif text-xl text-cream/85 italic"
          >
            {sub}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-4 text-cream/60 text-sm leading-relaxed max-w-md mx-auto"
          >
            {desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-6 flex flex-col gap-3 max-w-xs mx-auto"
          >
            <Button
              asChild
              className="bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide px-7 py-5 rounded-none border border-gold/40 glow-pulse text-sm w-full"
            >
              <a href="#reservations" className="flex items-center gap-2 justify-center">
                <UtensilsCrossed className="h-4 w-4" />
                Reservar Mesa
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold hover:border-gold font-medium tracking-wide px-7 py-5 rounded-none bg-transparent text-sm w-full"
            >
              <a href="#cuts">Explorar los Cortes</a>
            </Button>
          </motion.div>

          {/* Compact stats row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-8 grid grid-cols-3 gap-4 max-w-sm mx-auto"
          >
            <div className="flex flex-col">
              <span className="font-display text-xl text-gold">
                <Counter to={15} prefix="+" />
              </span>
              <span className="mt-0.5 text-[9px] tracking-[0.2em] uppercase text-cream/50">Cortes</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl text-gold">150°</span>
              <span className="mt-0.5 text-[9px] tracking-[0.2em] uppercase text-cream/50">Parrilla</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl text-gold">100%</span>
              <span className="mt-0.5 text-[9px] tracking-[0.2em] uppercase text-cream/50">Gaúcho</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─────────── DESKTOP: ambient background + split layout ─────────── */}
      <div className="hidden lg:block absolute inset-0">
        {/* Subtle dark base */}
        <div className="absolute inset-0 bg-charcoal" />
        {/* Faint video echo on the far right for ambiance (low opacity, blurred) */}
        <video
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-20 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
        {/* Ember glows */}
        <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-ember/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-gold/5 blur-[100px]" />
      </div>

      {/* Vertical side label (desktop only) */}
      <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-gold/60" />
        <span className="vertical-text text-[10px] tracking-[0.4em] uppercase text-gold/70">
          {city}
        </span>
        <span className="h-16 w-px bg-gradient-to-t from-transparent to-gold/60" />
      </div>

      {/* ─────────── Content (DESKTOP ONLY — mobile copy is in the block above) ─────────── */}
      <motion.div
        style={{ opacity }}
        className="hidden lg:flex relative z-10 min-h-screen items-center px-20 pt-20 pb-16"
      >
        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT: copy */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-px w-8 sm:w-12 bg-gold/60" />
              <span className="inline-flex items-center gap-2 text-gold text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.4em] uppercase">
                <Flame className="h-3.5 w-3.5 animate-flicker" strokeWidth={1.5} />
                Desde la tradición gaúcha
              </span>
              <span className="h-px w-8 sm:w-12 bg-gold/60" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-medium text-cream leading-[0.95] text-[clamp(2.75rem,10vw,6rem)] tracking-tight"
            >
              {firstPart}{" "}
              <span className="text-gold-gradient italic">{lastWord}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55 }}
              className="mt-4 sm:mt-5 font-serif text-xl sm:text-2xl lg:text-3xl text-cream/85 italic max-w-xl"
            >
              {sub}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-4 text-cream/65 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed"
            >
              {desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.85 }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide px-7 sm:px-9 py-5 sm:py-6 rounded-none border border-gold/40 glow-pulse text-sm sm:text-base w-full sm:w-auto"
              >
                <a href="#reservations" className="flex items-center gap-2 justify-center">
                  <UtensilsCrossed className="h-4 w-4" />
                  Reservar Mesa
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold hover:border-gold font-medium tracking-wide px-7 sm:px-9 py-5 sm:py-6 rounded-none bg-transparent/40 backdrop-blur-sm text-sm sm:text-base w-full sm:w-auto"
              >
                <a href="#cuts">Explorar los Cortes</a>
              </Button>
            </motion.div>

            {/* Stats strip — animated counters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-10 sm:mt-14 grid grid-cols-3 gap-6 sm:gap-8 lg:gap-14 text-center lg:text-left w-full"
            >
              <div className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold">
                  <Counter to={15} prefix="+" />
                </span>
                <span className="mt-1 text-[9px] sm:text-[10px] lg:text-xs tracking-[0.2em] uppercase text-cream/50">
                  Cortes Premium
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold">150°</span>
                <span className="mt-1 text-[9px] sm:text-[10px] lg:text-xs tracking-[0.2em] uppercase text-cream/50">
                  A la Parrilla
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold">100%</span>
                <span className="mt-1 text-[9px] sm:text-[10px] lg:text-xs tracking-[0.2em] uppercase text-cream/50">
                  Tradición Gaúcha
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: framed video (desktop only) — fully visible, not cropped */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex order-2 justify-center items-center"
          >
            <div className="relative">
              {/* Decorative spinning ring behind frame */}
              <div className="absolute -inset-8 rounded-full border border-gold/10 animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-14 rounded-full border border-gold/5 pointer-events-none" style={{ animation: "spin-slow 50s linear infinite reverse" }} />

              {/* Video frame — 9:16 vertical */}
              <div className="relative w-[300px] xl:w-[340px] aspect-[9/16] overflow-hidden rounded-sm border border-gold/30 ember-glow bg-charcoal">
                <video
                  src={HERO_VIDEO}
                  poster={HERO_POSTER}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
                {/* Subtle top + bottom gradient inside frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/30 pointer-events-none" />

                {/* Top label badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-charcoal/70 backdrop-blur-sm border border-gold/30 px-3 py-1.5 rounded-sm">
                  <Flame className="h-3 w-3 text-ember animate-flicker" strokeWidth={1.5} />
                  <span className="text-[9px] tracking-[0.3em] uppercase text-gold">Rodizio</span>
                </div>

                {/* Bottom caption inside frame */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-serif italic text-cream/90 text-sm leading-snug">
                    Cortes premium. Tradición brasileña.
                  </p>
                </div>
              </div>

              {/* Floating stat badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-10 top-1/4 bg-charcoal border border-gold/30 px-4 py-3 rounded-sm ember-glow text-center hidden xl:block"
              >
                <p className="font-display text-2xl text-gold">1979</p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-cream/55">Tradición</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator (desktop only — mobile copy is at bottom already) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity }}
        className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-cream/40">Descubre</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="h-5 w-5 text-gold/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
