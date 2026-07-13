"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────
   Realistic fire particle system (canvas)
   Layers: smoke wisps → fire glow → embers → bright sparks
   ───────────────────────────────────────────────────────────────────── */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  type: "ember" | "spark" | "smoke";
  hue: number;
  flicker: number;
}

export function PageLoader() {
  const [show, setShow] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particles = particlesRef.current;
    let frame = 0;

    // Spawn a batch of particles each frame from the bottom-center fire source
    function spawn() {
      const cx = w / 2;
      const cy = h * 0.62; // fire source slightly below center (below the logo)

      // Embers — small glowing particles that rise
      for (let i = 0; i < 3; i++) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 120,
          y: cy + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -Math.random() * 1.8 - 0.4,
          life: 0,
          maxLife: 80 + Math.random() * 60,
          size: Math.random() * 2.2 + 0.8,
          type: "ember",
          hue: 20 + Math.random() * 25, // orange-red range
          flicker: Math.random() * Math.PI * 2,
        });
      }

      // Sparks — bright, fast, with short life
      if (Math.random() < 0.3) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 60,
          y: cy,
          vx: (Math.random() - 0.5) * 2.5,
          vy: -Math.random() * 3 - 1,
          life: 0,
          maxLife: 40 + Math.random() * 30,
          size: Math.random() * 1.2 + 0.4,
          type: "spark",
          hue: 45,
          flicker: 0,
        });
      }

      // Smoke — large, slow, semi-transparent, drifts up and fades
      if (Math.random() < 0.15) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 80,
          y: cy - 20,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -Math.random() * 0.5 - 0.2,
          life: 0,
          maxLife: 160 + Math.random() * 80,
          size: Math.random() * 30 + 20,
          type: "smoke",
          hue: 0,
          flicker: 0,
        });
      }
    }

    function tick() {
      frame++;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.62;

      // ── Fire glow at the source (flickering radial gradient) ──
      const flicker = 0.75 + Math.sin(frame * 0.15) * 0.12 + Math.random() * 0.13;
      const glowR = Math.max(1, 180 * flicker);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      glow.addColorStop(0, `rgba(255, 140, 40, ${0.45 * flicker})`);
      glow.addColorStop(0.3, `rgba(220, 80, 20, ${0.22 * flicker})`);
      glow.addColorStop(0.7, `rgba(120, 30, 10, ${0.08 * flicker})`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // ── Secondary warm glow beneath logo ──
      const logoGlow = ctx.createRadialGradient(cx, h * 0.45, 0, cx, h * 0.45, 140);
      logoGlow.addColorStop(0, `rgba(212, 175, 111, ${0.12 * flicker})`);
      logoGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = logoGlow;
      ctx.fillRect(0, 0, w, h);

      spawn();

      // ── Update + draw particles ──
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.015; // slight upward acceleration (heat)
        p.vx *= 0.992;
        p.flicker += 0.2;

        const t = p.life / p.maxLife;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        if (p.type === "smoke") {
          // Smoke: dark gray, expanding, very transparent, drifts
          const alpha = (1 - t) * 0.12;
          const r = p.size * (1 + t * 1.8);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(60, 50, 45, ${alpha})`;
          ctx.fill();
        } else if (p.type === "spark") {
          // Spark: bright white-yellow, sharp, fades fast
          const alpha = (1 - t) * 0.9;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 230, 150, ${alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(255, 200, 80, ${alpha})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          // Ember: glowing orange, flickering
          const flick = 0.6 + Math.sin(p.flicker) * 0.4;
          const alpha = (1 - t) * flick;
          const r = p.size * (1 - t * 0.3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${alpha})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = `hsla(${p.hue}, 100%, 50%, ${alpha})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Cap particle count for perf
      if (particles.length > 400) {
        particles.splice(0, particles.length - 400);
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Fire particle canvas — fills the screen behind the logo */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            aria-hidden
          />

          {/* Center content */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative">
              {/* Rotating decorative rings */}
              <div className="absolute -inset-6 rounded-full border border-gold/15 animate-spin-slow" />
              <div
                className="absolute -inset-10 rounded-full border border-gold/8"
                style={{ animationDirection: "reverse", animationDuration: "40s" }}
              />
              {/* Logo with warm fire glow */}
              <img
                src="/brand/fogo-logo-white.png"
                alt="Fogo de Chão"
                className="h-12 md:h-14 w-auto relative z-10 drop-shadow-[0_0_24px_rgba(255,140,40,0.5)]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 text-center"
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold/80">
                Encendiendo el fuego
              </p>
            </motion.div>

            {/* Loading bar */}
            <motion.div className="mt-6 h-px w-40 bg-gold/15 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
