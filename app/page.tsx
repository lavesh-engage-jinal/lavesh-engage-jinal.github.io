import type { CSSProperties } from "react";
import { ArtDefs, Bouquet, Corner, Mandala, Rings } from "./components/Art";
import Countdown from "./components/Countdown";
import CopyHashtag from "./components/CopyHashtag";
import Reveal from "./components/Reveal";
import Sky from "./components/Sky";
import { calendarUrl, event, mapsUrl } from "./event";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(event.mapsQuery)}&z=15&output=embed`;
const [groom, bride] = event.couple;

/** Splits a word into letters that rise in one after another. */
function Letters({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span className="letters" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": start + i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

const LANTERNS = [
  { left: "6%", len: 70, size: 54, delay: "0s" },
  { left: "15%", len: 150, size: 40, delay: "-1.2s" },
  { left: "84%", len: 120, size: 46, delay: "-.6s" },
  { left: "93%", len: 40, size: 58, delay: "-1.8s" },
];

const HEARTS = [
  { l: "8%", d: "11s", dl: "0s", s: 14 }, { l: "18%", d: "14s", dl: "-6s", s: 10 },
  { l: "30%", d: "12s", dl: "-3s", s: 12 }, { l: "46%", d: "15s", dl: "-9s", s: 9 },
  { l: "62%", d: "13s", dl: "-2s", s: 13 }, { l: "74%", d: "11s", dl: "-7s", s: 10 },
  { l: "86%", d: "14s", dl: "-4s", s: 15 }, { l: "94%", d: "12s", dl: "-10s", s: 9 },
];

const STEPS = [
  { n: "Capture", t: "Click your favourite moments from the celebration.", icon: <><rect x="3" y="7" width="18" height="13" rx="3" /><path d="M8 7l1.6-3h4.8L16 7" /><circle cx="12" cy="13.5" r="3.6" /></> },
  { n: "Tag", t: `Add ${event.hashtag} to your photos, stories and wishes.`, icon: <><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></> },
  { n: "Share", t: "Post them so we can relive the day through your eyes.", icon: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></> },
];

export default function Home() {
  return (
    <>
      <ArtDefs />

      {/* ───────── 1. Hero: a starry night with lanterns ───────── */}
      <header className="hero" id="top">
        <Sky />
        <div className="moon" aria-hidden="true" />
        <svg className="garland" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
          <path d={Array.from({ length: 12 }, (_, i) => `${i ? "" : "M0 4 "}Q${i * 100 + 50} 34 ${i * 100 + 100} 4`).join(" ")} />
        </svg>
        <div className="lanterns" aria-hidden="true">
          {LANTERNS.map((l) => (
            <div
              key={l.left}
              className="lantern"
              style={{ left: l.left, "--len": `${l.len}px`, "--w": `${l.size}px`, animationDelay: l.delay } as CSSProperties}
            >
              <i className="cord" />
              <i className="glow" />
              <svg viewBox="-50 0 100 230"><use href="#lantern" /></svg>
            </div>
          ))}
        </div>

        <nav className="nav">
          <a href="#top" className="mono" aria-label="Back to top">L<span>&amp;</span>J</a>
          <div className="nav-links">
            <a href="#celebration">Celebration</a>
            <a href="#details">Details</a>
            <a href="#moments">Moments</a>
            <a href="#card">Card</a>
          </div>
        </nav>

        <div className="hero-c">
          <div className="seal">
            <Mandala className="seal-mandala" />
            <svg className="seal-ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="92" pathLength={1} className="draw" />
              <circle cx="100" cy="100" r="82" pathLength={1} className="draw d2" />
            </svg>
            <span className="seal-mono">L<em>&amp;</em>J</span>
          </div>

          <p className="kicker">Together with our families</p>
          <h1 className="names">
            <Letters text={groom} start={0} />
            <span className="amp">&amp;</span>
            <Letters text={bride} start={7} />
          </h1>
          <p className="hero-sub">are getting engaged</p>

          <div className="pill-date">
            <span>{event.dayName}</span>
            <i aria-hidden="true" />
            <b>18 January 2027</b>
            <i aria-hidden="true" />
            <span>{event.time}</span>
          </div>
        </div>

        <Bouquet className="hero-flora hero-flora-bl" />
        <Bouquet className="hero-flora hero-flora-br" />

        <a href="#celebration" className="scroll-cue">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </header>

      <main>
        {/* ───────── 2. The invitation letter ───────── */}
        <section className="invite" id="celebration">
          <Reveal className="letter">
            <Corner className="corner c-tl" />
            <Corner className="corner c-tr" />
            <Corner className="corner c-bl" />
            <Corner className="corner c-br" />

            <Rings className="letter-rings" />
            <p className="eyebrow">Together with our families</p>
            <h2 className="letter-title">we cordially invite you to the</h2>
            <p className="letter-eng">Engagement</p>
            <p className="letter-cel">Celebration</p>

            <div className="duo" aria-label={`${groom} and ${bride}`}>
              <div className="medal"><span>L</span></div>
              <svg className="thread" viewBox="0 0 240 40" aria-hidden="true">
                <path d="M0 20 H96" pathLength={1} />
                <path d="M144 20 H240" pathLength={1} />
                <path className="heart" d="M120 33 C100 20 104 8 113 9 C117 10 120 14 120 14 C120 14 123 10 127 9 C136 8 140 20 120 33Z" pathLength={1} />
              </svg>
              <div className="medal"><span>J</span></div>
            </div>
            <div className="duo-names" aria-hidden="true">
              <span>{groom}</span>
              <span>{bride}</span>
            </div>

            <p className="letter-text">Please join us to celebrate our journey of love and togetherness.</p>
          </Reveal>
        </section>

        {/* ───────── Countdown ───────── */}
        <section className="countdown">
          <Reveal className="cd-wrap">
            <p className="eyebrow light">Counting down to the big day</p>
            <Countdown />
          </Reveal>
        </section>

        {/* ───────── 3. When & where: an event ticket ───────── */}
        <section className="details" id="details">
          <Reveal className="sec-head">
            <p className="eyebrow">The details</p>
            <h2 className="sec-title">When &amp; where</h2>
          </Reveal>

          <Reveal className="ticket">
            <div className="t-when">
              <p className="t-label">When</p>
              <p className="t-day">18</p>
              <p className="t-month">January 2027</p>
              <p className="t-week">{event.dayName}</p>
              <p className="t-time">{event.time}</p>
              <a className="btn btn-gold" href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to calendar</a>
            </div>
            <div className="t-perf" aria-hidden="true" />
            <div className="t-where">
              <p className="t-label">Where</p>
              <h3 className="t-venue">{event.venue}</h3>
              <p className="t-addr">
                {event.address.map((l) => (
                  <span key={l}>{l}<br /></span>
                ))}
              </p>
              <a className="btn btn-line" href={mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </Reveal>

          <Reveal className="map-frame">
            <div className="map">
              <iframe
                title={`Map showing ${event.venue}`}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </section>

        {/* ───────── 4. Hashtag ───────── */}
        <section className="moments" id="moments">
          <Sky stars={70} sparks={0} />
          <div className="hearts" aria-hidden="true">
            {HEARTS.map((h) => (
              <svg key={h.l} viewBox="0 0 24 24" style={{ left: h.l, width: h.s, animationDuration: h.d, animationDelay: h.dl }}>
                <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11Z" />
              </svg>
            ))}
          </div>

          <Reveal className="m-head">
            <p className="eyebrow light">Share your moments</p>
            <p className="tag">{event.hashtag}</p>
            <CopyHashtag />
          </Reveal>

          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} className="step" delay={i * 140}>
                <span className="step-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg>
                </span>
                <h3>{s.n}</h3>
                <p>{s.t}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────── Card download ───────── */}
        <section className="keep" id="card">
          <Reveal className="keep-img">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain image */}
            <img
              src={`${base}/lavesh-jinal-invite.jpg`}
              alt={`Engagement invitation card for ${groom} and ${bride}`}
              width={1200}
              height={1800}
              loading="lazy"
            />
          </Reveal>
          <Reveal className="keep-text" delay={120}>
            <p className="eyebrow">Keep the invitation</p>
            <h2 className="sec-title left">The invitation card</h2>
            <p>Download the printable card to save it on your phone or share it with family.</p>
            <a className="btn btn-dark" href={`${base}/lavesh-jinal-invite.jpg`} download="Lavesh-Jinal-Engagement-Invite.jpg">
              Download the card
            </a>
          </Reveal>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="foot">
        <Sky stars={60} sparks={8} />
        <Reveal>
          <p className="foot-names">{groom} <span>&amp;</span> {bride}</p>
          <p className="foot-text">Your presence will make our celebration even more special.</p>
          <p className="foot-date">18 · 01 · 2027 · Bhayandar West</p>
        </Reveal>
      </footer>
    </>
  );
}
