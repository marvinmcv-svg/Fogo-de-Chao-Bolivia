"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@prisma/client";
import type { SettingMap } from "@/lib/content";

export function Testimonials({
  testimonials,
  settings,
}: {
  testimonials: Testimonial[];
  settings?: SettingMap;
}) {
  const googleRating = settings?.google_rating ?? "4.8";
  const facebookRating = settings?.facebook_rating ?? "4.7";
  const happyCustomers = settings?.happy_customers ?? "+10k";

  return (
    <section className="relative py-14 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto max-w-7xl px-5">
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
              Voces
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
            Lo que dicen quienes
            <span className="text-gold-gradient italic"> ya vivieron el fuego</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="relative bg-card/40 border border-gold/15 rounded-sm p-8 hover:border-gold/35 transition-colors"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-gold/10" fill="currentColor" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.08, type: "spring", stiffness: 200 }}
                  >
                    <Star className="h-4 w-4 text-gold" fill="currentColor" strokeWidth={0} />
                  </motion.span>
                ))}
              </div>
              <blockquote className="text-cream/80 leading-relaxed font-serif italic text-lg mb-7">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-5 border-t border-gold/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/5 font-display text-gold text-lg">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-cream font-medium text-sm">{t.name}</p>
                  <p className="text-cream/45 text-xs">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Aggregate */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8 md:gap-12 text-center"
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 justify-center">
              <span className="font-display text-3xl text-gold">{googleRating}</span>
              <Star className="h-5 w-5 text-gold" fill="currentColor" strokeWidth={0} />
            </div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-cream/45 mt-1">
              Google Reviews
            </span>
          </div>
          <div className="h-10 w-px bg-gold/15" />
          <div className="flex flex-col">
            <span className="font-display text-3xl text-gold">{facebookRating}</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-cream/45 mt-1">
              Facebook
            </span>
          </div>
          <div className="h-10 w-px bg-gold/15" />
          <div className="flex flex-col">
            <span className="font-display text-3xl text-gold">{happyCustomers}</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-cream/45 mt-1">
              Comensales felices
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
