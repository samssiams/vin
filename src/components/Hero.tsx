"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { FloatingHearts } from "./FloatingHearts";
import { LottieHeart } from "./LottieHeart";
import { FiChevronDown } from "react-icons/fi";

export function Hero() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grain">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fdf8f5] via-[#f8e8e8] to-[#f5d0d0]" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-rose/20 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-blush/40 blur-3xl" />

      <FloatingHearts count={14} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex justify-center mb-4"
        >
          <LottieHeart />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-deep-rose/80 tracking-[0.3em] uppercase text-sm md:text-base mb-6"
        >
          A tiny celebration for my favorite hooman
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[1.1] text-burgundy mb-8"
        >
          Happy
          <br />
          <span className="text-shimmer">Yelli Day</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-lg md:text-xl text-burgundy/70 max-w-xl mx-auto leading-relaxed font-light"
        >
          Some days deserve more than a passing note.
          <br />
          This one is for the way your presence softens everything —
          <br />
          the laughter, the calm, the little moments that stay.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-sm tracking-widest uppercase text-deep-rose/60">
            Keep going, there&apos;s more to this page
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiChevronDown className="w-6 h-6 text-deep-rose/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
