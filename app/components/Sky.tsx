"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Star = { x: number; y: number; s: number; d: number; dl: number };
type Spark = { x: number; d: number; dl: number; s: number; dx: string };

/** Twinkling stars, a shooting star and rising gold sparks. Made on the client so HTML matches. */
export default function Sky({ stars = 110, sparks = 14 }: { stars?: number; sparks?: number }) {
  const [sky, setSky] = useState<{ stars: Star[]; sparks: Spark[] }>({ stars: [], sparks: [] });

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setSky({
        stars: Array.from({ length: stars }, () => ({
          x: Math.random() * 100,
          y: Math.random() * 100,
          s: Math.random() < 0.85 ? 1 + Math.random() : 2 + Math.random() * 1.2,
          d: 2 + Math.random() * 4,
          dl: -Math.random() * 6,
        })),
        sparks: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? []
          : Array.from({ length: sparks }, () => ({
              x: Math.random() * 100,
              d: 9 + Math.random() * 10,
              dl: -Math.random() * 18,
              s: 2 + Math.random() * 3,
              dx: `${Math.random() * 60 - 30}px`,
            })),
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [stars, sparks]);

  return (
    <div className="sky" aria-hidden="true">
      {sky.stars.map((st, i) => (
        <i
          key={i}
          className="star"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            animationDuration: `${st.d}s`,
            animationDelay: `${st.dl}s`,
          }}
        />
      ))}
      {sky.sparks.map((sp, i) => (
        <i
          key={`s${i}`}
          className="spark"
          style={
            {
              left: `${sp.x}%`,
              width: sp.s,
              height: sp.s,
              animationDuration: `${sp.d}s`,
              animationDelay: `${sp.dl}s`,
              "--dx": sp.dx,
            } as CSSProperties
          }
        />
      ))}
      <i className="shoot" />
      <i className="shoot shoot-2" />
    </div>
  );
}
