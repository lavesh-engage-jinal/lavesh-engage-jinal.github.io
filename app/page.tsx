import type { CSSProperties } from "react";
import { ARCH_INNER, ARCH_OUTER, ArtDefs, Bells, Corner, Divider, Elephant, Kalash, Lotus, Rings } from "./components/Art";
import Countdown from "./components/Countdown";
import CopyHashtag from "./components/CopyHashtag";
import Reveal from "./components/Reveal";
import GoldDust from "./components/Sky";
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

export default function Home() {
  return (
    <>
      <ArtDefs />

      {/* ───────── 1. Hero: a gold jharokha on royal maroon ───────── */}
      <header className="hero" id="top">
        <GoldDust />
        <Bells />

        <nav className="nav">
          <div className="nav-links">
            <a href="#celebration">Celebration</a>
            <a href="#details">Details</a>
            <a href="#moments">Moments</a>
            <a href="#card">Card</a>
          </div>
        </nav>

        <div className="jharokha">
          <svg className="arch" viewBox="0 0 600 860" preserveAspectRatio="none" aria-hidden="true">
            <path className="a1" pathLength={1} d={ARCH_OUTER} />
            <path className="a2" pathLength={1} d={ARCH_INNER} />
          </svg>
          <Lotus className="arch-lotus" />

          <div className="j-c">
            <p className="jai" lang="hi">॥ जय जिनेन्द्र ॥</p>
            <Kalash className="kalash" />
            <p className="kicker">Together with our families</p>
            <h1 className="names">
              <Letters text={groom} start={0} />
              <span className="amp">&amp;</span>
              <Letters text={bride} start={7} />
            </h1>
            <p className="hero-sub">are getting engaged</p>
            <Divider className="hero-div" />
            <div className="date">
              <span>{event.dayName}</span>
              <b>18 · 01 · 2027</b>
              <span>{event.time}</span>
            </div>
          </div>

          <Elephant className="ele ele-l" />
          <Elephant className="ele ele-r" />
        </div>

        <a href="#celebration" className="scroll-cue">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </header>

      <main>
        {/* ───────── 2. The invitation ───────── */}
        <section className="invite" id="celebration">
          <Reveal className="letter">
            <div className="letter-in">
              <Corner className="corner c-tl" />
              <Corner className="corner c-tr" />
              <Corner className="corner c-bl" />
              <Corner className="corner c-br" />

              <Rings className="letter-rings" />
              <p className="eyebrow">Together with our families</p>
              <h2 className="letter-title">we cordially invite you to the</h2>
              <p className="letter-eng">Engagement</p>
              <p className="letter-cel">Celebration</p>

              <Divider />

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
            </div>
          </Reveal>
        </section>

        {/* ───────── Countdown ───────── */}
        <section className="countdown">
          <Reveal className="cd-wrap">
            <p className="eyebrow">Counting down to the auspicious day</p>
            <Countdown />
          </Reveal>
        </section>

        {/* ───────── 3. When & where ───────── */}
        <section className="details" id="details">
          <Reveal className="sec-head">
            <p className="eyebrow dark">The details</p>
            <h2 className="sec-title">When &amp; where</h2>
            <Divider className="dark" />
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
              <iframe title={`Map showing ${event.venue}`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </section>

        {/* ───────── 4. Hashtag ───────── */}
        <section className="moments" id="moments">
          <GoldDust count={26} />
          <Reveal className="m-head">
            <Lotus className="m-lotus" />
            <p className="eyebrow">Share your moments</p>
            <p className="tag">{event.hashtag}</p>
            <CopyHashtag className="btn btn-gold" />
          </Reveal>
        </section>

        {/* ───────── Card download ───────── */}
        <section className="keep" id="card">
          <Reveal className="keep-img">
            <div className="card-frame">
              <Corner className="corner c-tl" />
              <Corner className="corner c-tr" />
              <Corner className="corner c-bl" />
              <Corner className="corner c-br" />
              <div className="card-mat">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain image */}
                <img src={`${base}/lavesh-jinal-invite.jpg`} alt={`Engagement invitation card for ${groom} and ${bride}`} width={1200} height={1800} loading="lazy" />
                <i className="card-shine" aria-hidden="true" />
              </div>
            </div>
          </Reveal>
          <Reveal className="keep-text" delay={120}>
            <Lotus className="keep-lotus" />
            <p className="eyebrow dark">Keep the invitation</p>
            <h2 className="sec-title">The invitation card</h2>
            <Divider className="dark" />
            <p>Download the printable card to save it on your phone or share it with family.</p>
            <div className="keep-btns">
              <a className="btn btn-maroon" href={`${base}/lavesh-jinal-invite.jpg`} download="Lavesh-Jinal-Engagement-Invite.jpg">
                Download the card
              </a>
              <a className="btn btn-outline" href={`${base}/lavesh-jinal-invite.jpg`} target="_blank" rel="noopener noreferrer">
                View full size
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="foot">
        <GoldDust count={20} />
        <Reveal>
          <Kalash className="foot-kalash" />
          <p className="foot-jai" lang="hi">जय जिनेन्द्र</p>
          <p className="foot-names">{groom} <span>&amp;</span> {bride}</p>
          <p className="foot-text">Your presence will make our celebration even more special.</p>
          <p className="foot-date">18 · 01 · 2027 · Bhayandar West</p>
        </Reveal>
      </footer>
    </>
  );
}
