"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const chapters = [
  {
    number: "01",
    title: "That First Message",
    text: "I messaged you first, and honestly, I wasn't sure you'd reply. Then, before I knew it, we were talking like we had known each other for much longer. The conversation carried on, and somehow it turned into calling until morning, with every word making the distance feel smaller.",
  },
  {
    number: "02",
    title: "Our First Date",
    text: "We finally met up at Uptown Centre, had our first meal together, shared coffee, and let the day unfold naturally. Pasta, fries, and that easy little conversation that slowly melted the awkwardness away. Bit by bit, we got comfortable with each other, and the connection just kept growing.",
  },
  {
    number: "03",
    title: "The Best Part",
    text: "Having you in my life feels like the happiest thing that has ever happened to me. It is the kind of feeling that makes me want to hold on to this moment, keep growing with it, and keep moving forward together with all the warmth, peace, and joy you bring.",
  },
  {
    number: "04",
    title: "Still Choosing You",
    text: "Love isn't just the first spark. It's every day after — choosing the same person again, even when the world is loud. I choose you. Today, tomorrow, and in all the soft hours in between.",
  },
];

function Chapter({
  chapter,
  index,
}: {
  chapter: (typeof chapters)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid md:grid-cols-[120px_1fr] gap-6 md:gap-12 items-start"
    >
      <div className="flex md:flex-col items-baseline gap-3 md:gap-1">
        <span className="font-serif text-4xl md:text-5xl text-rose/60 font-medium">
          {chapter.number}
        </span>
        <div className="hidden md:block w-px h-16 bg-gradient-to-b from-rose/40 to-transparent ml-4" />
      </div>
      <div>
        <h3 className="font-serif text-2xl md:text-3xl text-burgundy mb-4">
          {chapter.title}
        </h3>
        <p className="text-burgundy/75 text-lg leading-relaxed max-w-xl font-light">
          {chapter.text}
        </p>
      </div>
    </motion.article>
  );
}

export function Story() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" });

  return (
    <section className="relative py-24 md:py-36 px-6 bg-gradient-to-b from-[#f5d0d0] via-[#fdf8f5] to-[#faf6f1]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 md:mb-28"
        >
          <p className="text-deep-rose/70 tracking-[0.25em] uppercase text-sm mb-4">
            Chapters of us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-burgundy">
            How We Started
          </h2>
        </motion.div>

        <div className="space-y-20 md:space-y-28">
          {chapters.map((ch, i) => (
            <Chapter key={ch.number} chapter={ch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
