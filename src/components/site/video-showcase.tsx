"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Flame } from "lucide-react";
import type { VideoShowcase } from "@prisma/client";

export function VideoShowcaseSection({ videos }: { videos: VideoShowcase[] }) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const mainRef = useRef<HTMLVideoElement>(null);

  const current = videos[active];

  const togglePlay = () => {
    const v = mainRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = mainRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const selectVideo = (i: number) => {
    setActive(i);
    setPlaying(true);
  };

  if (!current) return null;

  return (
    <section id="videos" className="relative py-14 md:py-24 lg:py-32 overflow-hidden bg-charcoal">
      {/* Ember glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-96 w-96 rounded-full bg-ember/8 blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-5 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-gold text-[11px] tracking-[0.4em] uppercase">
              En Movimiento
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
            El fuego cobra
            <span className="text-gold-gradient italic"> vida</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-cream/65 text-base md:text-lg"
          >
            Brasas, cuchillos y hospitalidad — un vistazo al ritual que se vive cada noche.
          </motion.p>
        </div>

        {/* Main video player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-sm border border-gold/25 ember-glow group"
        >
          <video
            key={current.id}
            ref={mainRef}
            src={current.src}
            poster={current.poster}
            autoPlay
            loop
            muted={muted}
            playsInline
            className="w-full h-[45vh] sm:h-[55vh] md:h-[70vh] object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/30 pointer-events-none" />

          {/* Top label */}
          <div className="absolute top-5 left-5 flex items-center gap-2 bg-charcoal/60 backdrop-blur-sm border border-gold/30 px-3.5 py-1.5 rounded-sm">
            <Flame className="h-3.5 w-3.5 text-ember animate-flicker" strokeWidth={1.5} />
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
              {current.title}
            </span>
          </div>

          {/* Center play/pause */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center group/play"
            aria-label={playing ? "Pausar" : "Reproducir"}
          >
            <span className={`flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 backdrop-blur-md border border-gold/50 transition-all duration-500 ${playing ? "opacity-0 group-hover/play:opacity-100 scale-90 group-hover/play:scale-100" : "opacity-100 scale-100"}`}>
              {playing ? (
                <Pause className="h-8 w-8 text-gold" fill="currentColor" />
              ) : (
                <Play className="h-8 w-8 text-gold ml-1" fill="currentColor" />
              )}
            </span>
          </button>

          {/* Bottom bar */}
          <div className="absolute bottom-0 inset-x-0 p-5 md:p-7 flex items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-cream">{current.title}</h3>
              {current.desc && (
                <p className="text-cream/70 text-sm mt-1 max-w-md">{current.desc}</p>
              )}
            </div>
            <button
              onClick={toggleMute}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/70 backdrop-blur-sm border border-gold/30 text-gold hover:bg-gold/15 transition-colors shrink-0"
              aria-label={muted ? "Activar sonido" : "Silenciar"}
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>

        {/* Thumbnail strip */}
        <div className="mt-5 grid grid-cols-2 md:grid-cols-5 gap-3">
          {videos.map((v, i) => (
            <motion.button
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => selectVideo(i)}
              className={`relative overflow-hidden rounded-sm border transition-all duration-300 group/thumb ${
                i === active
                  ? "border-gold/60 ring-1 ring-gold/30"
                  : "border-gold/15 hover:border-gold/40 opacity-70 hover:opacity-100"
              }`}
            >
              <div className="relative h-24 md:h-28">
                <img src={v.poster} alt={v.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-charcoal/40 group-hover/thumb:bg-charcoal/20 transition-colors" />
                {i === active && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="h-9 w-9 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/50 flex items-center justify-center">
                      <Play className="h-4 w-4 text-gold ml-0.5" fill="currentColor" />
                    </span>
                  </span>
                )}
              </div>
              <div className="px-3 py-2 text-left">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold/80 truncate">{v.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
