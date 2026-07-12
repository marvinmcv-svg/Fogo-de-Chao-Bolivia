"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_STEPS, STATIC_IMAGES } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="relative py-14 md:py-24 lg:py-32 bg-card/30">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
           style={{ backgroundImage: `url(${STATIC_IMAGES.texture})`, backgroundSize: "cover" }} />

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
              El Ritual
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
            La experiencia
            <span className="text-gold-gradient italic"> Rodizio</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-cream/65 text-base md:text-lg leading-relaxed"
          >
            Un banquete sin principio ni fin. Tú marcas el ritmo con un token de doble
            color; los gaúchos responden con fuego y acero.
          </motion.p>
        </div>

        {/* Token visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-6 md:gap-12 mb-14 md:mb-20"
        >
          <div className="text-center">
            <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-full bg-emerald-700/30 border-2 border-emerald-500/60 flex items-center justify-center mx-auto ember-glow">
              <span className="font-display text-3xl md:text-4xl text-emerald-300">SÍ</span>
            </div>
            <p className="mt-3 text-[10px] tracking-[0.3em] uppercase text-cream/60">Verde · Servid</p>
          </div>
          <div className="text-gold/40 text-2xl">·</div>
          <div className="text-center">
            <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-full bg-red-900/30 border-2 border-red-500/50 flex items-center justify-center mx-auto">
              <span className="font-display text-2xl md:text-3xl text-red-300">NO</span>
            </div>
            <p className="mt-3 text-[10px] tracking-[0.3em] uppercase text-cream/60">Rojo · Pausa</p>
          </div>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {EXPERIENCE_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative bg-card/60 border border-gold/15 rounded-sm p-5 md:p-7 hover:border-gold/40 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="font-display text-4xl md:text-5xl text-gold/30 group-hover:text-gold/60 transition-colors">
                  {step.num}
                </span>
                <span className="h-px w-8 bg-gold/30 mt-4" />
              </div>
              <h3 className="font-display text-2xl text-cream mb-3">{step.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
