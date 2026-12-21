import { ArtDefs, Bouquet, Mandala, Rings } from "./components/Art";
import Countdown from "./components/Countdown";
import CopyHashtag from "./components/CopyHashtag";
import Petals from "./components/Petals";
import Reveal from "./components/Reveal";
import { calendarUrl, event, mapsUrl } from "./event";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(event.mapsQuery)}&z=15&output=embed`;
const [groom, bride] = event.couple;

export default function Home() {
  return (
    <>
      <ArtDefs />

      {/* ───────── Hero ───────── */}
      <header className="hero" id="top">
        <Mandala className="hero-mandala" />
        <Petals />
        <Bouquet className="hero-flora hero-flora-tl" />
        <Bouquet className="hero-flora hero-flora-br" />

        <nav className="nav">
          <a href="#top" className="mono" aria-label="Back to top">L<span>&amp;</span>J</a>
          <div className="nav-links">
            <a href="#celebration">Celebration</a>
            <a href="#details">Details</a>
            <a href="#card">Invitation card</a>
          </div>
        </nav>

        <div className="arch">
          <Rings className="arch-rings" />
          <p className="arch-kicker">Together with our families</p>
          <h1 className="names">
            <span className="name n1">{groom}</span>
            <span className="amp">&amp;</span>
            <span className="name n2">{bride}</span>
          </h1>
          <p className="arch-sub">are getting engaged</p>
          <div className="arch-date">
            <span>{event.dayName}</span>
            <b>18 · 01 · 2027</b>
            <span>11 AM</span>
          </div>
        </div>

        <a href="#celebration" className="scroll-cue">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </header>

      <main>
        {/* ───────── Invitation ───────── */}
        <section className="invite" id="celebration">
          <Reveal className="invite-inner">
            <p className="eyebrow">You are cordially invited</p>
            <h2 className="invite-title">
              to the <em>Engagement</em> Celebration
            </h2>
            <div className="rule" aria-hidden="true"><span /></div>
            <p className="invite-text">
              Please join us to celebrate our journey of love and togetherness, as {groom} and {bride} begin
              their forever with the blessings of family and friends.
            </p>
          </Reveal>
        </section>

        {/* ───────── Countdown ───────── */}
        <section className="countdown">
          <Mandala className="cd-mandala" />
          <Reveal>
            <p className="eyebrow light">Counting down to the big day</p>
            <Countdown />
          </Reveal>
        </section>

        {/* ───────── Details ───────── */}
        <section className="details" id="details">
          <Reveal>
            <p className="eyebrow">The details</p>
            <h2 className="sec-title">When &amp; where</h2>
          </Reveal>

          <div className="cards">
            <Reveal as="article" className="card">
              <span className="card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
              </span>
              <p className="card-label">When</p>
              <h3 className="card-title">{event.dayName}, {event.dateLong}</h3>
              <p className="card-text">{event.time}</p>
              <a className="btn btn-dark" href={calendarUrl} target="_blank" rel="noopener noreferrer">
                Add to calendar
              </a>
            </Reveal>

            <Reveal as="article" className="card" delay={120}>
              <span className="card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              </span>
              <p className="card-label">Where</p>
              <h3 className="card-title">{event.venue}</h3>
              <p className="card-text">{event.address.join(" ")}</p>
              <a className="btn btn-dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
            </Reveal>
          </div>

          <Reveal className="map">
            <iframe
              title={`Map showing ${event.venue}`}
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </section>

        {/* ───────── Hashtag ───────── */}
        <section className="hashtag">
          <Reveal>
            <p className="eyebrow">Share your moments</p>
            <p className="tag">{event.hashtag}</p>
            <p className="tag-text">Tag your photos and wishes so we can relive the day through your eyes.</p>
            <CopyHashtag />
          </Reveal>
        </section>

        {/* ───────── Card download ───────── */}
        <section className="keep" id="card">
          <Reveal as="figure" className="keep-img">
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
        <Bouquet className="foot-flora" />
        <Reveal>
          <p className="foot-names">{groom} <span>&amp;</span> {bride}</p>
          <p className="foot-text">Your presence will make our celebration even more special.</p>
          <p className="foot-date">18 · 01 · 2027 · Bhayandar West</p>
        </Reveal>
      </footer>
    </>
  );
}
