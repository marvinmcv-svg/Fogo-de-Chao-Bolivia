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

  // Split headline for the gradient word treatment
  const headlineParts = headline.split(" ");
  const lastWord = headlineParts.pop() ?? "";
  const firstPart = headlineParts.join(" ");

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden grain bg-charcoal">
      {/* ─────────── Full-screen video background ─────────── */}
      <div className="absolute inset-0">
        <video
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
        {/* Overlays: light at top (for navbar), strong at bottom (for copy legibility) */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
      </div>

      {/* ─────────── Content — pushed to bottom so video is visible above ─────────── */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 min-h-screen flex flex-col justify-end px-5 sm:px-8 pb-10 pt-24 sm:pb-14"
      >
        <div className="w-full max-w-3xl mx-auto text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-4 sm:mb-5"
          >
            <span className="h-px w-8 sm:w-12 bg-gold/60" />
            <span className="inline-flex items-center gap-2 text-gold text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.4em] uppercase">
              <Flame className="h-3.5 w-3.5 animate-flicker" strokeWidth={1.5} />
              Rodizio Brasileño
            </span>
            <span className="h-px w-8 sm:w-12 bg-gold/60" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-medium text-cream leading-[0.95] text-[clamp(2.5rem,11vw,7rem)] tracking-tight"
          >
            {firstPart}{" "}
            <span className="text-gold-gradient italic">{lastWord}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-3 sm:mt-4 font-serif text-xl sm:text-2xl lg:text-3xl text-cream/85 italic"
          >
            {sub}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-3 sm:mt-4 text-cream/65 max-w-xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed"
          >
            {desc}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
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
              className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold hover:border-gold font-medium tracking-wide px-7 sm:px-9 py-5 sm:py-6 rounded-none bg-charcoal/40 backdrop-blur-sm text-sm sm:text-base w-full sm:w-auto"
            >
              <a href="#cuts">Explorar los Cortes</a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 sm:mt-12 grid grid-cols-3 gap-6 sm:gap-8 lg:gap-16 max-w-xl mx-auto"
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
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity }}
        className="hidden sm:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-cream/40">Descubre</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="h-4 w-4 text-gold/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
