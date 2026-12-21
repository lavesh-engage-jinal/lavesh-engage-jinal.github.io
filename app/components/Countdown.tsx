"use client";

import { useEffect, useState } from "react";
import { event } from "../event";

const pad = (n: number) => String(n).padStart(2, "0");
const LABELS = ["Days", "Hours", "Minutes", "Seconds"];

function parts(now: number) {
  let ms = Math.max(0, event.startUtc - now);
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  const m = Math.floor(ms / 6e4); ms -= m * 6e4;
  return [String(d), pad(h), pad(m), pad(Math.floor(ms / 1000))];
}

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

  const values = now === null ? ["—", "—", "—", "—"] : parts(now);

  return (
    <div className="cd">
      {values.map((v, i) => (
        <div key={LABELS[i]} className="cd-cell">
          <span className="cd-num" suppressHydrationWarning>{v}</span>
          <span className="cd-lab">{LABELS[i]}</span>
        </div>
      ))}
    </div>
  );
}
