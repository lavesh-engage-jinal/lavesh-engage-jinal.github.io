"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Mote = { x: number; y: number; d: number; dl: number; s: number; dx: string };

/** Slowly rising gold dust. Positions are made on the client so server and client HTML match. */
export default function GoldDust({ count = 40 }: { count?: number }) {
  const [motes, setMotes] = useState<Mote[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = requestAnimationFrame(() =>
      setMotes(
        Array.from({ length: count }, () => ({
          x: Math.random() * 100,
          y: 40 + Math.random() * 70,
          d: 9 + Math.random() * 12,
          dl: -Math.random() * 20,
          s: 1 + Math.random() * 2.6,
          dx: `${Math.random() * 60 - 30}px`,
        })),
      ),
    );
    return () => cancelAnimationFrame(id);
  }, [count]);

  return (
    <div className="dust" aria-hidden="true">
      {motes.map((m, i) => (
        <i
          key={i}
          style={
            {
              left: `${m.x}%`,
              top: `${m.y}%`,
              width: m.s,
              height: m.s,
              animationDuration: `${m.d}s`,
              animationDelay: `${m.dl}s`,
              "--dx": m.dx,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
