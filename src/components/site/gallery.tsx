"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Instagram } from "lucide-react";
import type { GalleryItem } from "@prisma/client";

const spanClass: Record<string, string> = {
  tall: "md:row-span-2",
  wide: "md:col-span-2",
  normal: "",
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-14 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
                Galería
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05]"
            >
              El fuego, la mesa,
              <span className="text-gold-gradient italic"> el momento</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://www.instagram.com/fogodechao.bo/?hl=es"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-cream/70 hover:text-gold transition-colors text-sm border border-gold/25 px-4 py-2.5 rounded-sm hover:border-gold/50"
          >
            <Instagram className="h-4 w-4" />
            @fogodechao.bo
          </motion.a>
        </div>

        {/* Masonry-ish grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-sm border border-gold/15 hover:border-gold/50 transition-all ${spanClass[item.span] ?? ""}`}
            >
              <img
                src={item.src}
                alt={item.tag}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <span className="absolute bottom-3 left-4 text-[10px] tracking-[0.3em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                {item.tag}
              </span>
              <span className="absolute top-3 right-3 h-7 w-7 rounded-full bg-charcoal/60 border border-gold/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-gold text-xs">+</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && items[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-5 md:p-10"
          >
            <button
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 h-11 w-11 rounded-full border border-gold/40 text-gold hover:bg-gold/10 flex items-center justify-center transition-colors"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              key={active}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[85vh]"
            >
              <img
                src={items[active].src}
                alt={items[active].tag}
                className="w-full h-full object-contain max-h-[80vh] rounded-sm border border-gold/20"
              />
              <div className="text-center mt-4">
                <span className="text-[11px] tracking-[0.3em] uppercase text-gold">
                  {items[active].tag}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
