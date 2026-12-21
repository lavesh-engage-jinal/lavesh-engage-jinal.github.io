"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Petal = { left: number; dur: number; delay: number; scale: number; dx: string; r: string };

export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Random positions are created on the client only, so server and client HTML match.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = requestAnimationFrame(() =>
      setPetals(
        Array.from({ length: 22 }, () => ({
          left: Math.random() * 100,
          dur: 9 + Math.random() * 10,
          delay: -Math.random() * 20,
          scale: 0.6 + Math.random() * 0.8,
          dx: `${Math.random() * 30 - 15}vw`,
          r: `${Math.random() * 720 - 360}deg`,
        })),
      ),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <i
          key={i}
          style={
            {
              left: `${p.left}%`,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              scale: p.scale,
              "--dx": p.dx,
              "--r": p.r,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
