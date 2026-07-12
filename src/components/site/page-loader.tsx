"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame } from "lucide-react";

export function PageLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative">
              {/* Spinning ring */}
              <div className="absolute -inset-6 rounded-full border border-gold/20 animate-spin-slow" />
              <div className="absolute -inset-10 rounded-full border border-gold/10 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "40s" }} />
              <img
                src="/brand/fogo-logo-white.png"
                alt="Fogo de Chão"
                className="h-12 md:h-14 w-auto relative z-10 drop-shadow-[0_0_20px_rgba(212,175,111,0.4)]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 text-center"
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold/70 mt-1.5">
                Encendiendo el fuego
              </p>
            </motion.div>

            {/* Loading bar */}
            <motion.div
              className="mt-6 h-px w-40 bg-gold/15 overflow-hidden"
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
