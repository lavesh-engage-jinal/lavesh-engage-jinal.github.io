"use client";

import { useState } from "react";
import { event } from "../event";

export default function CopyHashtag({ className = "btn btn-gold" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(event.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the hashtag is printed above the button */
    }
  };

  return (
    <button type="button" className={className} onClick={copy}>
      {copied ? "Copied" : "Copy hashtag"}
    </button>
  );
}
