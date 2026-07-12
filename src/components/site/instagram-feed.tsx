"use client";

import { motion } from "framer-motion";
import { Instagram, Heart, Flame } from "lucide-react";
import { STATIC_IMAGES } from "@/lib/content";

type IgPost = { src: string; caption: string; likes: string };

const POSTS: IgPost[] = [
  { src: STATIC_IMAGES.ig.meat1, caption: "Picanha al punto perfecto 🔥", likes: "1.2k" },
  { src: STATIC_IMAGES.ig.carving, caption: "El arte del corte gaúcho", likes: "894" },
  { src: STATIC_IMAGES.ig.picanha, caption: "Brasas vivas, paciencia infinita", likes: "2.1k" },
  { src: STATIC_IMAGES.ig.cocktail, caption: "Coctelería brasileña 🍹", likes: "657" },
  { src: STATIC_IMAGES.ig.meat2, caption: "El fuego no se apaga", likes: "1.5k" },
  { src: STATIC_IMAGES.ig.gaucho, caption: "Tradición centenaria en cada skewer", likes: "1.8k" },
  { src: STATIC_IMAGES.ig.caipirinha, caption: "Caipirinha de la casa", likes: "743" },
  { src: STATIC_IMAGES.ig.detail, caption: "Detalles que importan ✨", likes: "1.1k" },
  { src: STATIC_IMAGES.ig.pao, caption: "Pão de queijo recién horneado", likes: "998" },
  { src: STATIC_IMAGES.ig.dessert, caption: "Brigadeiro de cierre", likes: "856" },
  { src: STATIC_IMAGES.ig.meat3, caption: "Costela 12 horas al fuego", likes: "2.4k" },
  { src: STATIC_IMAGES.ig.celebration, caption: "Celebraciones que saben a fuego", likes: "1.3k" },
];

export function InstagramFeed() {
  // Duplicate the array for seamless marquee loop
  const loop = [...POSTS, ...POSTS];

  return (
    <section id="instagram" className="relative py-14 md:py-24 lg:py-32 overflow-hidden bg-card/20">
      <div className="container mx-auto max-w-7xl px-5 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-5"
            >
              <Instagram className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
                @fogodechao.bo
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05]"
            >
              Síguenos en
              <span className="text-gold-gradient italic"> el fuego</span>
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
            className="inline-flex items-center gap-2 text-cream/80 hover:text-gold transition-colors text-sm border border-gold/30 px-5 py-3 rounded-sm hover:border-gold/60 hover:bg-gold/5"
          >
            <Instagram className="h-4 w-4" />
            Ver más en Instagram
          </motion.a>
        </div>
      </div>

      {/* Marquee track 1 (left to right) */}
      <div className="marquee-track relative flex overflow-hidden">
        <div className="flex gap-4 md:gap-6 animate-marquee shrink-0 pr-4 md:pr-6">
          {loop.map((post, i) => (
            <IgCard key={`r1-${i}`} post={post} />
          ))}
        </div>
      </div>

      {/* Marquee track 2 (reverse, offset) */}
      <div className="marquee-track relative flex overflow-hidden mt-4 md:mt-6">
        <div className="flex gap-4 md:gap-6 animate-marquee-reverse shrink-0 pr-4 md:pr-6">
          {[...POSTS.slice(6), ...POSTS.slice(0, 6), ...POSTS.slice(6), ...POSTS.slice(0, 6)].map((post, i) => (
            <IgCard key={`r2-${i}`} post={post} />
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-charcoal to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-charcoal to-transparent pointer-events-none z-10" />

      {/* Bottom stats bar */}
      <div className="container mx-auto max-w-7xl px-5 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-14"
        >
          {[
            { num: "+15k", label: "Seguidores" },
            { num: "+800", label: "Publicaciones" },
            { num: "4.8★", label: "Valoración" },
            { num: "+10k", label: "Comensales felices" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl md:text-4xl text-gold-gradient">{s.num}</p>
              <p className="text-[10px] tracking-[0.25em] uppercase text-cream/45 mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function IgCard({ post }: { post: IgPost }) {
  return (
    <a
      href="https://www.instagram.com/fogodechao.bo/?hl=es"
      target="_blank"
      rel="noopener noreferrer"
      className="group relative shrink-0 w-56 md:w-72 overflow-hidden rounded-sm border border-gold/15 hover:border-gold/45 transition-all duration-500"
    >
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img
          src={post.src}
          alt={post.caption}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
        {/* Instagram icon top-right */}
        <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-charcoal/60 backdrop-blur-sm border border-gold/30 flex items-center justify-center">
          <Instagram className="h-4 w-4 text-gold" strokeWidth={1.5} />
        </span>
        {/* Hover heart + likes */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-1.5 text-cream text-xs">
            <Heart className="h-3.5 w-3.5 text-ember" fill="currentColor" />
            <span>{post.likes}</span>
          </div>
          <p className="text-cream/85 text-xs mt-1 line-clamp-2">{post.caption}</p>
        </div>
      </div>
    </a>
  );
}
