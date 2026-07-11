"use client";

import { motion } from "framer-motion";
import { Flame, UtensilsCrossed, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden grain">
      {/* Background image with kenburns */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Fogo de Chão — churrasco al fuego"
          className="h-full w-full object-cover animate-kenburns"
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-transparent to-charcoal/60" />
        {/* Ember vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(20,15,10,0.85)_100%)]" />
      </div>

      {/* Vertical side label */}
      <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-gold/60" />
        <span className="vertical-text text-[10px] tracking-[0.4em] uppercase text-gold/70">
          Santa Cruz · Bolivia
        </span>
        <span className="h-16 w-px bg-gradient-to-t from-transparent to-gold/60" />
      </div>

      {/* Right side social */}
      <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-5 z-20">
        <span className="h-12 w-px bg-gradient-to-b from-transparent to-gold/40" />
        <a
          href="https://www.instagram.com/fogodechao.bo/?hl=es"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cream/60 hover:text-gold transition-colors text-xs tracking-[0.3em] vertical-text"
        >
          Instagram
        </a>
        <span className="h-12 w-px bg-gradient-to-t from-transparent to-gold/40" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-5 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-4 mb-7"
        >
          <span className="h-px w-12 bg-gold/60" />
          <span className="inline-flex items-center gap-2 text-gold text-[11px] tracking-[0.4em] uppercase">
            <Flame className="h-3.5 w-3.5" strokeWidth={1.5} />
            Desde la tradición gaúcha
          </span>
          <span className="h-px w-12 bg-gold/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-medium text-cream leading-[0.95] text-[clamp(3rem,11vw,8.5rem)] tracking-tight"
        >
          Fogo de <span className="text-gold-gradient italic">Chão</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-6 font-serif text-2xl md:text-3xl text-cream/85 italic max-w-2xl"
        >
          El ritual del fuego. El arte del churrasco.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-5 text-cream/60 max-w-xl text-base md:text-lg leading-relaxed"
        >
          Rodizio brasileño en el corazón de Santa Cruz de la Sierra. Cortes premium
          tallados al momento por gaúchos, brasas vivas, hospitalidad sin límites.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide px-9 py-6 rounded-none border border-gold/40 ember-glow text-base"
          >
            <a href="#reservations" className="flex items-center gap-2">
              <UtensilsCrossed className="h-4 w-4" />
              Reservar Mesa
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-gold/40 text-cream hover:bg-gold/10 hover:text-gold hover:border-gold font-medium tracking-wide px-9 py-6 rounded-none bg-transparent text-base"
          >
            <a href="#cuts">Explorar los Cortes</a>
          </Button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-8 md:gap-16 text-center"
        >
          {[
            { num: "+15", label: "Cortes Premium" },
            { num: "150°", label: "A la Parrilla" },
            { num: "100%", label: "Tradición Gaúcha" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <span className="font-display text-3xl md:text-4xl text-gold">
                {s.num}
              </span>
              <span className="mt-1 text-[10px] md:text-xs tracking-[0.2em] uppercase text-cream/50">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-cream/40">
          Descubre
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-gold/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
