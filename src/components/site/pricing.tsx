"use client";

import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PricingTier } from "@prisma/client";

export function Pricing({ tiers }: { tiers: PricingTier[] }) {
  return (
    <section className="relative py-14 md:py-24 lg:py-32 bg-card/30">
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
              La Mesa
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
            Experiencias para
            <span className="text-gold-gradient italic"> cada apetito</span>
          </motion.h2>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {tiers.map((tier, i) => {
            const features: string[] = (() => {
              try {
                return JSON.parse(tier.features) as string[];
              } catch {
                return [];
              }
            })();
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className={`relative rounded-sm p-8 flex flex-col transition-all duration-500 ${
                  tier.featured
                    ? "bg-gradient-to-b from-card to-charcoal border-2 border-gold/40 ember-glow"
                    : "bg-card/40 border border-gold/15 hover:border-gold/30"
                }`}
              >
                {tier.featured && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-gold text-charcoal text-[10px] tracking-[0.25em] uppercase font-medium px-4 py-1.5 rounded-sm"
                  >
                    <Crown className="h-3 w-3" strokeWidth={2} />
                    Recomendado
                  </motion.div>
                )}

                <h3 className="font-display text-2xl text-cream">{tier.name}</h3>
                <p className="text-[11px] tracking-[0.2em] uppercase text-cream/45 mt-1.5">
                  {tier.hours}
                </p>

                <div className="mt-6 mb-7 flex items-baseline gap-2">
                  <span className="font-display text-5xl text-gold">{tier.price}</span>
                  <span className="text-cream/45 text-xs">{tier.per}</span>
                </div>

                <div className="gold-divider mb-7" />

                <ul className="space-y-3.5 flex-1">
                  {features.map((f, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.06 }}
                      className="flex items-start gap-3 text-cream/70 text-sm"
                    >
                      <span className="flex h-5 w-5 mt-0.5 items-center justify-center rounded-full border border-gold/40 bg-gold/5 shrink-0">
                        <Check className="h-3 w-3 text-gold" strokeWidth={2.5} />
                      </span>
                      {f}
                    </motion.li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`mt-8 rounded-none py-5 ${
                    tier.featured
                      ? "bg-gold text-charcoal hover:bg-gold/90 border border-gold/40"
                      : "bg-transparent border border-gold/40 text-cream hover:bg-gold/10 hover:text-gold"
                  }`}
                >
                  <a href="#reservations">Reservar</a>
                </Button>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-10 text-cream/40 text-sm"
        >
          Niños (6–12 años) 50% de descuento · Menores de 6 años no pagan · Bebidas y
          postres adicionales se cobran aparte.
        </motion.p>
      </div>
    </section>
  );
}
