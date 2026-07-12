"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { STATIC_IMAGES } from "@/lib/content";
import type { SettingMap } from "@/lib/content";

export function About({ settings }: { settings?: SettingMap }) {
  const heading =
    settings?.about_heading ?? "Del sur de Brasil al corazón de Bolivia";
  return (
    <section id="about" className="relative py-14 md:py-24 lg:py-36 overflow-hidden">
      {/* Soft ember glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-ember/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="overflow-hidden rounded-sm border border-gold/15">
                  <img
                    src={STATIC_IMAGES.about}
                    alt="Gaúcho tallando carne a la parrilla"
                    className="w-full h-44 sm:h-60 lg:h-72 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="overflow-hidden rounded-sm border border-gold/15">
                  <img
                    src={STATIC_IMAGES.fire}
                    alt="Brasas vivas"
                    className="w-full h-32 sm:h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4 pt-0 sm:pt-6 lg:pt-10">
                <div className="overflow-hidden rounded-sm border border-gold/15">
                  <img
                    src={STATIC_IMAGES.aboutSecondary}
                    alt="Servicio de churrasco"
                    className="w-full h-32 sm:h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="overflow-hidden rounded-sm border border-gold/15">
                  <img
                    src={STATIC_IMAGES.texture}
                    alt="Carne a la parrilla"
                    className="w-full h-44 sm:h-60 lg:h-72 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-1/3 bg-charcoal border border-gold/30 px-4 py-3 sm:px-6 sm:py-4 rounded-sm ember-glow text-center"
            >
              <Flame className="h-5 w-5 sm:h-6 sm:w-6 text-ember mx-auto mb-1 animate-flicker" strokeWidth={1.5} />
              <p className="font-display text-xl sm:text-2xl text-gold">100%</p>
              <p className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-cream/60">
                Fogo a la Brasas
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
                Nuestra Tradición
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05] mb-7">
              {heading.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="text-gold-gradient italic">
                {heading.split(" ").slice(-2).join(" ")}
              </span>
            </h2>

            <div className="space-y-5 text-cream/70 leading-relaxed text-[15px] md:text-base">
              <p>
                Fogo de Chão nació en las pampas del sur de Brasil, donde los gaúchos
                reunían a sus familias alrededor del fuego y asaban las mejores carnes
                sobre espadas de hierro, lentamente, brasas vivas, sal de flor.
              </p>
              <p>
                Aquella tradición centenaria viajó hasta Santa Cruz de la Sierra y se
                convirtió en ritual. Hoy, nuestros gaúchos circulan entre las mesas con
                skewers humeantes, tallando cada corte al punto exacto que el comensal
                desea — una y otra vez, hasta que decide pausar.
              </p>
              <p className="font-serif italic text-cream/80 text-lg border-l-2 border-gold/50 pl-5">
                “No servimos carne. Servimos el fuego, la paciencia y la hospitalidad de
                una tradición que se niega a apagarse.”
              </p>
            </div>

            {/* Feature pills */}
            <div className="mt-9 grid grid-cols-2 gap-4">
              {[
                { num: "1979", label: "Tradición gaúcha" },
                { num: "Brasas", label: "Fuego a leña natural" },
                { num: "+15", label: "Cortes en rotación" },
                { num: "Sin límite", label: "Rodizio continuo" },
              ].map((f) => (
                <div
                  key={f.label}
                  className="border border-gold/15 bg-card/40 px-4 py-3 rounded-sm hover:border-gold/40 transition-colors"
                >
                  <p className="font-display text-xl text-gold">{f.num}</p>
                  <p className="text-[11px] tracking-wider uppercase text-cream/55 mt-0.5">
                    {f.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
