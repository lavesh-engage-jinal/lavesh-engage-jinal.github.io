/* Shared SVG artwork: roses, bouquets and the gold rings. Rendered once, referenced with <use>. */
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc9a" />
          <stop offset=".45" stopColor="#d4a24c" />
          <stop offset=".7" stopColor="#b8862f" />
          <stop offset="1" stopColor="#7a4c12" />
        </linearGradient>
        <radialGradient id="pk" cx=".42" cy=".38" r=".75">
          <stop offset="0" stopColor="#fff3f1" />
          <stop offset=".55" stopColor="#f6c6c2" />
          <stop offset="1" stopColor="#d98890" />
        </radialGradient>
        <radialGradient id="pk2" cx=".42" cy=".38" r=".75">
          <stop offset="0" stopColor="#ffe9ea" />
          <stop offset=".55" stopColor="#eea9ad" />
          <stop offset="1" stopColor="#c66d79" />
        </radialGradient>
        <radialGradient id="iv" cx=".42" cy=".38" r=".75">
          <stop offset="0" stopColor="#fffef8" />
          <stop offset=".6" stopColor="#f9ecc9" />
          <stop offset="1" stopColor="#ddc28c" />
        </radialGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#6a1a2a" stopOpacity=".28" />
        </linearGradient>
        <g id="petal">
          <path d="M0 2 C-28 -6 -36 -40 -6 -46 Q0 -42 6 -46 C36 -40 28 -6 0 2Z" />
          <path
            d="M0 2 C-28 -6 -36 -40 -6 -46 Q0 -42 6 -46 C36 -40 28 -6 0 2Z"
            fill="url(#sh)"
            stroke="#9c4a58"
            strokeOpacity=".28"
            strokeWidth=".8"
          />
        </g>
        <symbol id="rose" viewBox="-50 -50 100 100">
          {[0, 72, 144, 216, 288].map((r) => (
            <use key={r} href="#petal" transform={`rotate(${r})`} />
          ))}
          <g transform="scale(.74) rotate(36)">
            {[0, 72, 144, 216, 288].map((r) => (
              <use key={r} href="#petal" transform={`rotate(${r})`} />
            ))}
          </g>
          <g transform="scale(.5) rotate(12)">
            {[0, 90, 180, 270].map((r) => (
              <use key={r} href="#petal" transform={`rotate(${r})`} />
            ))}
          </g>
          <circle r="11" fill="#7a2a3a" opacity=".18" />
          <path
            d="M-7 3 C-9 -6 0 -10 6 -6 C10 -2 7 5 1 5 C-3 5 -4 1 -1 -1"
            fill="none"
            stroke="#8a3a4a"
            strokeOpacity=".5"
            strokeWidth="1.6"
          />
        </symbol>
        <symbol id="leaf" viewBox="0 0 40 16">
          <path d="M0 8 C10 -2 30 -2 40 8 C30 18 10 18 0 8Z" fill="#a3b896" />
          <path d="M0 8 C10 -2 30 -2 40 8 C30 4 10 4 0 8Z" fill="#c2d3b4" />
          <path d="M2 8 H36" stroke="#7d9670" strokeWidth=".9" />
        </symbol>
        <symbol id="sprig" viewBox="0 0 100 100">
          <path d="M5 95 C30 70 55 45 95 5" stroke="#8fa582" strokeWidth="1.6" fill="none" />
          <g fill="#fffaf0" stroke="#e0cc9e" strokeWidth=".7">
            {[
              [30, 70, 3.5], [40, 58, 3], [52, 50, 3.6], [62, 36, 3], [74, 28, 3.4],
              [86, 14, 3], [24, 62, 2.6], [46, 40, 2.6], [70, 18, 2.6], [60, 56, 2.6],
            ].map(([cx, cy, r]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        </symbol>
        <symbol id="bouquet" viewBox="0 0 300 300">
          <use href="#sprig" x="150" y="40" width="130" height="130" />
          <use href="#sprig" x="20" y="150" width="130" height="130" transform="rotate(70 85 215)" />
          <use href="#leaf" x="160" y="60" width="90" height="36" transform="rotate(25 205 78)" />
          <use href="#leaf" x="190" y="140" width="80" height="32" transform="rotate(5 230 156)" />
          <use href="#leaf" x="30" y="180" width="90" height="36" transform="rotate(80 75 198)" />
          <use href="#leaf" x="110" y="200" width="70" height="28" transform="rotate(55 145 214)" />
          <use href="#leaf" x="0" y="80" width="60" height="24" transform="rotate(-20 30 92)" />
          <use href="#rose" x="135" y="18" width="100" height="100" fill="url(#iv)" />
          <use href="#rose" x="10" y="135" width="96" height="96" fill="url(#iv)" />
          <use href="#rose" x="20" y="20" width="140" height="140" fill="url(#pk)" />
          <use href="#rose" x="120" y="110" width="78" height="78" fill="url(#pk2)" />
        </symbol>
        <symbol id="ringset" viewBox="0 0 120 80">
          <g className="r r1">
            <circle cx="47" cy="50" r="23" fill="none" stroke="url(#g)" strokeWidth="6.5" />
          </g>
          <g className="r r2">
            <circle cx="73" cy="50" r="23" fill="none" stroke="url(#g)" strokeWidth="6.5" />
            <path d="M69 13 L77 13 L81 19 L73 27 L65 19Z" fill="#fff" stroke="#c8963c" strokeWidth="1.4" />
            <path d="M65 19 H81 M73 27 L69 19 L73 13 L77 19Z" fill="none" stroke="#cdb98e" strokeWidth=".7" />
          </g>
        </symbol>
        <g id="mpt">
          <path d="M0 -34 C10 -46 10 -54 0 -60 C-10 -54 -10 -46 0 -34Z" />
          <path d="M0 -60 C14 -72 14 -84 0 -90 C-14 -84 -14 -72 0 -60Z" />
          <circle cy="-95" r="1.6" />
        </g>
        <symbol id="mandala" viewBox="-100 -100 200 200">
          <g fill="none" stroke="currentColor" strokeWidth=".5">
            <circle r="98" />
            <circle r="91" />
            <circle r="62" />
            <circle r="34" />
            <circle r="16" />
            {Array.from({ length: 16 }, (_, i) => (
              <use key={i} href="#mpt" transform={`rotate(${i * 22.5})`} />
            ))}
            {Array.from({ length: 16 }, (_, i) => (
              <use key={`b${i}`} href="#mpt" transform={`rotate(${i * 22.5 + 11.25}) scale(.55)`} />
            ))}
          </g>
        </symbol>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9c7631" />
          <stop offset=".5" stopColor="#f6dd9f" />
          <stop offset="1" stopColor="#9c7631" />
        </linearGradient>
        <symbol id="lantern" viewBox="-50 0 100 230">
          <path d="M-12 0 H12 L18 18 H-18Z" fill="url(#g)" />
          <path d="M-28 18 H28 C28 36 18 44 0 46 C-18 44 -28 36 -28 18Z" fill="url(#g)" />
          <path d="M-32 46 H32 L38 170 H-38Z" fill="url(#g)" />
          <path d="M-22 56 H22 L27 160 H-27Z" fill="#fff3c4" />
          <path d="M-22 56 H22 L27 160 H-27Z" fill="url(#lglow)" />
          <path d="M-7 56 V160 M7 56 V160 M-25 108 H25" stroke="#c8963c" strokeWidth="2" />
          <path d="M-42 170 H42 L32 190 H-32Z" fill="url(#g)" />
          <path d="M-18 190 H18 L0 218Z" fill="url(#g)" />
          <circle cy="225" r="5" fill="url(#g)" />
        </symbol>
        <radialGradient id="lglow" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#fff9de" />
          <stop offset="1" stopColor="#ffcf6b" stopOpacity=".6" />
        </radialGradient>
        <symbol id="corner" viewBox="0 0 120 120">
          <g fill="none" stroke="url(#g)" strokeWidth="1.6">
            <path d="M4 116 V44 C4 22 22 4 44 4 H116" />
            <path d="M14 116 V50 C14 30 30 14 50 14 H116" strokeWidth=".8" />
            <path d="M44 4 C44 28 28 44 4 44" />
            <circle cx="44" cy="44" r="5" fill="url(#g)" />
            <path d="M56 44 C72 44 80 34 80 22 M44 56 C44 72 34 80 22 80" strokeWidth="1" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Rings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden="true">
      <use href="#ringset" />
    </svg>
  );
}

export function Bouquet({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <use href="#bouquet" />
    </svg>
  );
}

export function Mandala({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
      <use href="#mandala" />
    </svg>
  );
}

export function Corner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <use href="#corner" />
    </svg>
  );
}
