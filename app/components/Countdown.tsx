"use client";

import { useEffect, useState } from "react";
import { event } from "../event";

const pad = (n: number) => String(n).padStart(2, "0");
const R = 52;
const C = 2 * Math.PI * R;

function parts(now: number) {
  let ms = Math.max(0, event.startUtc - now);
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  const m = Math.floor(ms / 6e4); ms -= m * 6e4;
  const s = Math.floor(ms / 1000);
  return [
    { v: String(d), f: Math.min(1, d / 365), l: "Days" },
    { v: pad(h), f: h / 24, l: "Hours" },
    { v: pad(m), f: m / 60, l: "Minutes" },
    { v: pad(s), f: s / 60, l: "Seconds" },
  ];
}

/** Four gold rings that empty as the day approaches; each number slides in when it changes. */
export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);

  const cells =
    now === null
      ? ["Days", "Hours", "Minutes", "Seconds"].map((l) => ({ v: "—", f: 0, l }))
      : parts(now);

  return (
    <div className="cd">
      {cells.map((c) => (
        <div key={c.l} className="cd-cell">
          <div className="cd-ring">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r={R} className="cd-track" />
              <circle
                cx="60"
                cy="60"
                r={R}
                className="cd-bar"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - c.f)}
              />
            </svg>
            <span key={c.v} className="cd-num" suppressHydrationWarning>{c.v}</span>
          </div>
          <span className="cd-lab">{c.l}</span>
        </div>
      ))}
    </div>
  );
}
