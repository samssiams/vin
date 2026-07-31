"use client";

import { motion } from "motion/react";
import { useMemo } from "react";

const HEARTS = ["💕", "💗", "💖", "❤️", "✨", "🌸"];

export function FloatingHearts({ count = 12 }: { count?: number }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      emoji: HEARTS[i % HEARTS.length],
        left: `${(i * 8.3 + (i * 7 % 5)) % 100}%`,
        delay: (i * 1.37) % 4,
        duration: 6 + ((i * 2.17) % 6),
        size: 16 + ((i * 3.71) % 20),
        xDrift: ((i * 13) % 80) - 40,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute bottom-[-40px]"
          style={{
            left: h.left,
            fontSize: h.size,
          }}
          initial={{ y: 0, opacity: 0, x: 0 }}
          animate={{
            y: "-110vh",
            opacity: [0, 0.7, 0.7, 0],
            x: h.xDrift,
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {h.emoji}
        </motion.span>
      ))}
    </div>
  );
}
