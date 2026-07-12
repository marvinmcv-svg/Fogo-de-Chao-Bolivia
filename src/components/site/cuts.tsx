"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import type { MeatCut } from "@prisma/client";

export function Cuts({ cuts }: { cuts: MeatCut[] }) {
  return (
    <section id="cuts" className="relative py-14 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-ember/5 blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-5 relative">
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
              Los Cortes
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
            Tallados al fuego,
            <span className="text-gold-gradient italic"> sin límite</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-cream/65 text-base md:text-lg leading-relaxed"
          >
            Cada corte desfila sobre espadas de hierro, flameado sobre brasas naturales y
            servido al punto exacto que pidas. Estos son algunos de nuestros favoritos.
          </motion.p>
        </div>

        {/* Cuts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuts.map((cut, i) => (
            <motion.article
              key={cut.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-sm border border-gold/15 bg-card/40 hover:border-gold/40 transition-colors duration-500"
            >
              {/* Image with reveal-on-load clip */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={cut.img}
                  alt={cut.name}
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                {/* Origin tag */}
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="absolute top-4 left-4 text-[10px] tracking-[0.25em] uppercase text-gold bg-charcoal/70 backdrop-blur-sm px-3 py-1 border border-gold/30"
                >
                  {cut.origin}
                </motion.span>
                {/* Hover flame */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                  <Flame className="h-5 w-5 text-ember animate-flicker" strokeWidth={1.5} />
                </div>
                {/* Name overlay */}
                <h3 className="absolute bottom-4 left-5 font-display text-3xl text-cream">
                  {cut.name}
                </h3>
                {/* Gold line under name on hover */}
                <motion.span
                  className="absolute bottom-3 left-5 h-px bg-gold"
                  initial={{ width: 0 }}
                  whileInView={{ width: 0 }}
                  whileHover={{ width: "50%" }}
                />
              </div>
              {/* Body */}
              <div className="p-6">
                <p className="text-cream/65 text-sm leading-relaxed">{cut.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-gold/70 group-hover:text-gold transition-colors">
                  <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                  <span className="text-[10px] tracking-[0.3em] uppercase">Servicio continuo</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-14 text-cream/40 text-sm italic font-serif"
        >
          La rotación de cortes varía según disponibilidad y temporada. Pregunta a tu
          maître por las especialidades del día.
        </motion.p>
      </div>
    </section>
  );
}
