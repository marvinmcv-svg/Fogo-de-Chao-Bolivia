"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { STATIC_IMAGES } from "@/lib/content";

export function QuoteBanner() {
  return (
    <section className="relative py-14 md:py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={STATIC_IMAGES.fire}
          alt="Fuego"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/60" />
      </div>

      <div className="container mx-auto max-w-5xl px-5 relative text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center mb-7"
        >
          <Flame className="h-9 w-9 text-ember animate-flicker" strokeWidth={1.2} />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display italic text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-cream leading-[1.15]"
        >
          “El fuego no se apaga.
          <br />
          <span className="text-gold-gradient">Solo cambia de manos.</span>”
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-9 flex items-center justify-center gap-4"
        >
          <span className="h-px w-12 bg-gold/40" />
          <span className="text-[11px] tracking-[0.4em] uppercase text-gold/80">
            Proverbio Gaúcho
          </span>
          <span className="h-px w-12 bg-gold/40" />
        </motion.div>
      </div>
    </section>
  );
}
