"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bouquet, Rings } from "./Art";
import { event } from "../event";

const DURATIONS = [4200, 4800, 5200, 4600, 4200, 5200, 5600];
const FULL = DURATIONS.length;

export default function Film({ replayKey }: { replayKey: number }) {
  const [scene, setScene] = useState(0);
  const [on, setOn] = useState(false);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const go = useCallback((i: number) => {
    setOn(false);
    setScene(i);
  }, []);

  // Restart from the beginning (or jump to the full card for reduced motion).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = requestAnimationFrame(() => go(reduce ? FULL : 0));
    return () => cancelAnimationFrame(id);
  }, [replayKey, go]);

  // Drive the current scene: reveal its content, fill its progress bar, then advance.
  useEffect(() => {
    const reveal = requestAnimationFrame(() => setOn(true));
    barRefs.current.forEach((b, k) => b?.style.setProperty("--p", k < scene ? "100%" : "0%"));
    if (scene >= FULL) return () => cancelAnimationFrame(reveal);

    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / DURATIONS[scene]) * 100);
      barRefs.current[scene]?.style.setProperty("--p", `${p}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const timer = setTimeout(() => go(scene + 1), DURATIONS[scene]);
    return () => {
      cancelAnimationFrame(reveal);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [scene, go]);

  const skip = () => {
    setOn(false);
    setScene((s) => Math.min(s + 1, FULL));
  };

  const cls = (i: number) => `scene${scene === i ? " active" : ""}${scene === i && on ? " on" : ""}`;
  const [a, b] = event.couple;

  return (
    <div
      className="card"
      role="button"
      tabIndex={0}
      aria-label="Invitation film. Tap to skip to the next scene."
      onClick={skip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          skip();
        }
      }}
    >
      <Bouquet className="flora tl" />
      <Bouquet className="flora br" />
      <div className="frame" />
      <div className={`bars${scene >= FULL ? " done" : ""}`}>
        {DURATIONS.map((d, i) => (
          <span key={i} ref={(el) => { barRefs.current[i] = el; }} />
        ))}
      </div>

      <section className={cls(0)}>
        <Rings className="rings" />
        <p className="lede">Together with our families,<br />we cordially invite you to the</p>
      </section>

      <section className={cls(1)}>
        <h2 className="script big foil">Engagement</h2>
        <p className="sub">celebration</p>
        <p className="lede gap">Please join us to celebrate<br />our journey of love and togetherness</p>
      </section>

      <section className={cls(2)}>
        <h2 className="script huge foil">{a}</h2>
        <p className="and">and</p>
        <h2 className="script huge foil">{b}</h2>
      </section>

      <section className={cls(3)}>
        <p className="lede">Save the date</p>
        <p className="day foil">18</p>
        <p className="sub month">January 2027</p>
        <p className="lede">{event.dayName}</p>
      </section>

      <section className={cls(4)}>
        <p className="lede">From late morning to afternoon</p>
        <p className="pill gap">{event.time}</p>
        <p className="lede gap">We can’t wait to celebrate with you</p>
      </section>

      <section className={cls(5)}>
        <svg className="pin" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22Z" fill="url(#g)" />
          <circle cx="12" cy="9.5" r="2.6" fill="#fbe8e4" />
        </svg>
        <p className="venue">
          <b>{event.venue}</b>
          {event.address.map((l) => (
            <span key={l}>{l}<br /></span>
          ))}
        </p>
      </section>

      <section className={cls(6)}>
        <p className="pill tagpill">{event.hashtag}</p>
        <p className="lede gap">Your presence will make<br />our celebration even more special.</p>
        <h2 className="script foil sign">{a} &amp; {b}</h2>
      </section>

      <section className={`${cls(FULL)} sf`}>
        <p className="lede">Together with our families,<br />we cordially invite you to the</p>
        <Rings className="rings" />
        <h1 className="script eng foil">Engagement</h1>
        <p className="cel">CELEBRATION</p>
        <p className="join">Please join us to celebrate our journey of love and togetherness</p>
        <h2 className="script nm foil">{a}</h2>
        <p className="and">and</p>
        <h2 className="script nm foil">{b}</h2>
        <div className="when">
          <span className="pill">18<sup>th</sup> January 2027</span>
          <span className="pill">{event.time}</span>
        </div>
        <p className="venue">
          <b>{event.venue}</b>
          {event.address.join(" ")}
        </p>
        <p className="tag">{event.hashtag}</p>
        <p className="bye">Your presence will make our celebration even more special.</p>
      </section>
    </div>
  );
}
