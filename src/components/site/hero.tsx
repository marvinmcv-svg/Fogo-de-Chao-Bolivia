"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SettingMap } from "@/lib/content";
import { Counter } from "@/components/site/counter";

// Mobile: portrait video (9:16) — fills the screen perfectly.
// Desktop: landscape video (16:9) — covers the wide screen naturally.
const HERO_VIDEO_MOBILE = "/videos/hero-rodizio.mp4";
const HERO_POSTER_MOBILE = "/videos/hero-rodizio-poster.jpg";
const HERO_VIDEO_DESKTOP = "/videos/hero-desktop.mp4";
const HERO_POSTER_DESKTOP = "/videos/hero-desktop-poster.jpg";

export function Hero({ settings }: { settings?: SettingMap }) {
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
    <>
      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1 — Full-screen video. NO copy overlay. Video 100% visible.
         ═══════════════════════════════════════════════════════════════ */}
      <section
        id="top"
        className="relative h-screen min-h-[520px] w-full overflow-hidden grain bg-charcoal"
      >
        {/* Two videos: one for mobile (portrait 9:16), one for desktop (landscape 16:9).
            Each is shown/hidden via Tailwind responsive classes so only the
            matching video loads on each device. Both use object-cover to fill
            the entire screen with the meat well-framed. */}
        <video
          src={HERO_VIDEO_MOBILE}
          poster={HERO_POSTER_MOBILE}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-center lg:hidden"
        />
        <video
          src={HERO_VIDEO_DESKTOP}
          poster={HERO_POSTER_DESKTOP}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-center hidden lg:block"
        />
        {/* Very subtle top fade ONLY for navbar legibility — rest of video is clean */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-charcoal/70 to-transparent pointer-events-none" />

        {/* Scroll cue at the very bottom edge — doesn't block the video */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-cream/50">Descubre</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5 text-gold/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2 — Title + copy on solid charcoal (below the video).
          The video is fully visible above; this section is its own space.
         ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full bg-charcoal py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Ambient ember glows */}
        <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-ember/8 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-8 text-center">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-medium text-cream leading-[0.95] text-[clamp(2.5rem,11vw,7rem)] tracking-tight"
          >
            {firstPart}{" "}
            <span className="text-gold-gradient italic">{lastWord}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="mt-4 sm:mt-5 font-serif text-xl sm:text-2xl lg:text-3xl text-cream/85 italic"
          >
            {sub}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-4 text-cream/65 max-w-xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed"
          >
            {desc}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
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
              className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold hover:border-gold font-medium tracking-wide px-7 sm:px-9 py-5 sm:py-6 rounded-none bg-transparent text-sm sm:text-base w-full sm:w-auto"
            >
              <a href="#cuts">Explorar los Cortes</a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 sm:mt-14 grid grid-cols-3 gap-6 sm:gap-8 lg:gap-16 max-w-xl mx-auto"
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
      </section>
    </>
  );
}
