"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { FiHeart } from "react-icons/fi";

const playReasonClick = () => {
  if (typeof window === "undefined") return;

  const AudioContextClass = window.AudioContext;
  const audioContext = new AudioContextClass();
  const now = audioContext.currentTime;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(480, now);
  oscillator.frequency.exponentialRampToValueAtTime(320, now + 0.09);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.025, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.11);

  void audioContext.resume();
};

const reasons = [
  {
    title: "Your Eyes",
    detail:
      "Your eyes are the first thing that catches me every time. The way they shine, the way they soften when you smile, and the way they make everything in the world feel a little warmer. I could get lost in them for hours.",
  },
  {
    title: "Your Glasses",
    detail:
      "Those bayonetta glasses of yours somehow make you look even more beautiful and more like yourself. They fit you perfectly, and honestly, they make me notice you in a whole new way every single time.",
  },
  {
    title: "Your Smile",
    detail:
      "That smile of yours has a way of making my whole mood shift. It's gentle, bright, and so full of life that even the simplest moments feel unforgettable when you're in them.",
  },
  {
    title: "Your Mindset",
    detail:
      "The way you think, the way you talk, the little details you notice in everything around you it all makes me admire you more and more. You bring a kind of depth I never want to stop learning from.",
  },
  {
    title: "Your Kindness",
    detail:
      "You make people feel safe, seen, and cared for in the quietest ways. That softness in you is one of the rarest, most beautiful things about you.",
  },
  {
    title: "Everything Else",
    detail:
      "The way you make ordinary days feel special. The little things you do. The comfort of being with you. All of it adds up to one simple truth: being with you is something I never want to take for granted.",
  },
];

function ReasonCard({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      onClick={() => {
        setOpen(!open);
        playReasonClick();

        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      className={`
        group relative text-left p-6 md:p-8 rounded-2xl border transition-all duration-500
        ${
          open
            ? "bg-burgundy text-cream border-burgundy shadow-xl shadow-burgundy/20"
            : "bg-cream/80 border-rose/30 hover:border-rose/60 hover:bg-white hover:shadow-lg hover:shadow-rose/10"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`text-xs tracking-widest uppercase mb-2 block ${
              open ? "text-rose/80" : "text-deep-rose/50"
            }`}
          >
            Reason {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            className={`font-serif text-xl md:text-2xl ${
              open ? "text-cream" : "text-burgundy"
            }`}
          >
            {reason.title}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: open ? 12 : 0, scale: open ? 1.1 : 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <FiHeart
            className={`w-5 h-5 ${
              open ? "fill-rose text-rose" : "text-rose/60 group-hover:text-deep-rose"
            }`}
          />
        </motion.div>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
          marginTop: open ? 16 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="text-cream/90 leading-relaxed font-light text-base">
          {reason.detail}
        </p>
      </motion.div>

      {!open && (
        <p className="mt-3 text-sm text-deep-rose/40 group-hover:text-deep-rose/60 transition-colors">
          Tap to open
        </p>
      )}
    </motion.button>
  );
}

export function Reasons() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section className="relative py-24 md:py-36 px-6 bg-[#faf6f1]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-deep-rose/70 tracking-[0.25em] uppercase text-sm mb-4">
            A few of many
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-burgundy mb-4">
            Why You&apos;re My Favorite
          </h2>
          <p className="text-burgundy/60 max-w-md mx-auto font-light">
            Click each card. These are only the beginning of a list that never ends.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reasons.map((r, i) => (
            <ReasonCard key={r.title} reason={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
