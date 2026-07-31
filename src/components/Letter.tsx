"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function Letter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="relative py-24 md:py-36 px-6 bg-gradient-to-b from-[#faf6f1] to-[#f8e8e8]">
      <div className="max-w-2xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50, rotate: -1 }}
          animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="letter-paper relative rounded-sm p-8 sm:p-12 md:p-16"
        >
          {/* Decorative corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-rose/30" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-rose/30" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-rose/30" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-rose/30" />

          <p className="font-serif text-deep-rose/60 italic text-sm mb-8 tracking-wide">
            A letter, just for you
          </p>

          <div className="space-y-6 text-burgundy/85 font-light text-sm md:text-base leading-relaxed font-serif italic">
            <p>Yelli,</p>
            <p>
              I still think about how easy it became to talk to you, how natural the
              moments felt, and how quickly you turned into someone I wanted to know
              more about. What started as simple conversation slowly became something
              that felt honest, warm, and real.
            </p>
            <p>
              There is something about the way you make ordinary moments feel softer,
              brighter, and more meaningful. The more I learn about you, the more I find
              myself wanting to hold on to every part of this connection and every little
              thing that makes it feel like home.
            </p>
            <p>
              You make my days feel lighter, my thoughts feel calmer, and my heart feel
              more full than I ever thought it could. I do not have the perfect words for
              how much you mean to me, but I do know this much: being with you feels like
              one of the sweetest, most beautiful things I have ever been lucky enough to
              experience.
            </p>
            <p className="pt-4 font-serif text-xl text-burgundy italic">
              Forever grateful,
            </p>
            <p className="font-serif text-2xl text-burgundy">With all my heart</p>
          </div>

          {/* Wax seal-like element */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="absolute -bottom-6 right-10 md:right-16 w-14 h-14 rounded-full bg-gradient-to-br from-deep-rose to-burgundy shadow-lg flex items-center justify-center text-2xl"
          >
            💌
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
