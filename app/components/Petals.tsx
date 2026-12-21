"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Petal = { left: number; dur: number; delay: number; scale: number; dx: string; r: string };

/** Soft petals drifting down through the hero. Positions are made on the client so HTML matches. */
export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = requestAnimationFrame(() =>
      setPetals(
        Array.from({ length: 16 }, () => ({
          left: Math.random() * 100,
          dur: 12 + Math.random() * 12,
          delay: -Math.random() * 24,
          scale: 0.5 + Math.random() * 0.7,
          dx: `${Math.random() * 24 - 12}vw`,
          r: `${Math.random() * 540 - 270}deg`,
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
