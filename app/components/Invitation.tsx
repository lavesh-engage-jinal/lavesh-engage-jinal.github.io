"use client";

import { useState } from "react";
import Film from "./Film";
import Countdown from "./Countdown";
import { calendarUrl, event, mapsUrl } from "../event";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Invitation() {
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(event.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the hashtag is visible on the button */
    }
  };

  return (
    <main className="stage">
      <Film replayKey={replayKey} />

      <aside className="side">
        <h1>{event.couple[0]} &amp; {event.couple[1]}</h1>
        <p>are getting engaged. Counting down to the celebration:</p>
        <Countdown />
        <div className="facts">
          <div>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
            <span>{event.dayName}, {event.dateLong}</span>
          </div>
          <div>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            <span>{event.time}</span>
          </div>
          <div>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            <span>{event.venue}, {event.address.join(" ")}</span>
          </div>
        </div>
        <div className="btns">
          <button className="main" type="button" onClick={() => setReplayKey((k) => k + 1)}>
            Replay the film
          </button>
          <a href={calendarUrl} target="_blank" rel="noopener noreferrer">Add to calendar</a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
          <button type="button" onClick={copy}>{copied ? "Copied" : `Copy ${event.hashtag}`}</button>
          <a href={`${base}/lavesh-jinal-invite.jpg`} download="Lavesh-Jinal-Engagement-Invite.jpg">Download the card</a>
        </div>
        <p className="hint">Tap the card to skip ahead.</p>
      </aside>
    </main>
  );
}
