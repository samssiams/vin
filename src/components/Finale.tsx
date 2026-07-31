"use client";

import { motion, useInView } from "motion/react";
import { useRef, useCallback, useState } from "react";
import confetti from "canvas-confetti";
import { FiHeart } from "react-icons/fi";
import { FloatingHearts } from "./FloatingHearts";

const playClapSound = () => {
  if (typeof window === "undefined") return;

  const AudioContextClass = window.AudioContext;
  const audioContext = new AudioContextClass();

  const now = audioContext.currentTime;
  const clapBursts = [420, 640, 880];

  clapBursts.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.03);

    gain.gain.setValueAtTime(0.0001, now + index * 0.03);
    gain.gain.exponentialRampToValueAtTime(0.07, now + index * 0.03 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.03 + 0.09);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now + index * 0.03);
    oscillator.stop(now + index * 0.03 + 0.1);
  });

  void audioContext.resume();
};

export function Finale() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [celebrated, setCelebrated] = useState(false);

  const fireCelebration = useCallback(() => {
    setCelebrated(true);

    playClapSound();

    const duration = 3500;
    const end = Date.now() + duration;

    const colors = ["#e8a0a0", "#c45c6a", "#c9a227", "#7a2f3a", "#f5d0d0", "#ffffff"];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Center burst
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors,
      scalar: 1.1,
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8e8e8] via-[#f5d0d0] to-[#e8a0a0]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-white/30 blur-3xl" />

      <FloatingHearts count={10} />

      <div ref={ref} className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-burgundy/60 tracking-[0.3em] uppercase text-sm mb-6">
            And so
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-burgundy leading-tight mb-8">
            Here&apos;s to us —
            <br />
            <span className="text-deep-rose">today &amp; always</span>
          </h2>
          <p className="text-burgundy/70 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg mx-auto">
            May every day feel a little like this one; full of the quiet certainty
            that we found something rare.
          </p>

          <motion.button
            onClick={fireCelebration}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Play a cheers and clapping celebration"
            className={`
              group relative inline-flex items-center gap-3 px-10 py-5 rounded-full
              font-serif text-xl tracking-wide transition-all duration-500
              ${
                celebrated
                  ? "bg-burgundy text-cream shadow-xl shadow-burgundy/30"
                  : "bg-burgundy text-cream hover:bg-deep-rose shadow-lg shadow-burgundy/20"
              }
            `}
          >
            <FiHeart
              className={`w-5 h-5 transition-transform ${
                celebrated ? "fill-current animate-heart-beat" : "group-hover:scale-110"
              }`}
            />
            {celebrated ? "Miss You Boss" : "Say It With Me 👏"}
          </motion.button>

        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="text-burgundy/40 text-sm tracking-wide">
          From your favorite hooman · Made with love
        </p>
      </motion.footer>
    </section>
  );
}
