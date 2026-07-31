"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

// Lightweight heart animation data (minimal Lottie JSON for a pulsing heart)
const heartAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "Heart",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Heart",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 100, 100], e: [115, 115, 100] },
            { t: 15, s: [115, 115, 100], e: [100, 100, 100] },
            { t: 30, s: [100, 100, 100], e: [110, 110, 100] },
            { t: 45, s: [110, 110, 100], e: [100, 100, 100] },
            { t: 60, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  i: [
                    [0, -17.5],
                    [17.5, 0],
                    [0, 17.5],
                    [-17.5, 0],
                  ],
                  o: [
                    [0, 17.5],
                    [-17.5, 0],
                    [0, -17.5],
                    [17.5, 0],
                  ],
                  v: [
                    [0, -35],
                    [-35, 0],
                    [0, 35],
                    [35, 0],
                  ],
                  c: true,
                },
              },
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.77, 0.36, 0.42, 1] },
              o: { a: 0, k: 100 },
            },
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

export function LottieHeart({ className = "" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={className}>
      <Lottie
        animationData={heartAnimation}
        loop
        style={{ width: 80, height: 80 }}
      />
    </div>
  );
}
