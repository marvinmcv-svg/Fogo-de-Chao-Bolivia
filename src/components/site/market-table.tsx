"use client";

import { motion } from "framer-motion";
import { Leaf, Check } from "lucide-react";
import { STATIC_IMAGES, MARKET_TABLE_ITEMS } from "@/lib/content";

export function MarketTable() {
  return (
    <section id="market" className="relative py-14 md:py-24 lg:py-32 bg-card/30 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="overflow-hidden rounded-sm border border-gold/20">
              <img
                src={STATIC_IMAGES.marketTable}
                alt="Market Table gourmet"
                className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            {/* Floating label */}
            <div className="absolute -top-5 -right-5 lg:right-auto lg:-left-5 bg-charcoal border border-gold/30 px-5 py-3 ember-glow">
              <p className="font-display text-xl text-gold">Gourmet</p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-cream/55">Sin límite</p>
            </div>
          </motion.div>

          {/* Text + list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <Leaf className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
                Market Table
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05] mb-7">
              La mesa que
              <span className="text-gold-gradient italic"> nunca se vacía</span>
            </h2>

            <p className="text-cream/70 leading-relaxed mb-9 text-[15px] md:text-base">
              Una curation de la huerta, el mar y la tradición brasileña. Acompaña tus
              cortes con ensaladas frescas, feijoada humeante, moqueca bahiana, quesos
              curados y pan de queso recién horneado — tantas veces como desees.
            </p>

            {/* Items grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              {MARKET_TABLE_ITEMS.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="flex items-center gap-3 text-cream/75 text-sm"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold/40 bg-gold/5">
                    <Check className="h-3 w-3 text-gold" strokeWidth={2.5} />
                  </span>
                  {item}
                </motion.div>
              ))}
            </div>

            <div className="mt-9 inline-flex items-center gap-3 border border-gold/25 bg-card/40 px-5 py-3 rounded-sm">
              <span className="font-display text-2xl text-gold">Incluida</span>
              <span className="h-4 w-px bg-gold/30" />
              <span className="text-cream/60 text-sm">en toda experiencia Rodizio</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
