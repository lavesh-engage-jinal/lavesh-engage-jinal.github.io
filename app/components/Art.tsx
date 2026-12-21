/* Gold-foil line art for the royal maroon & gold theme: jharokha arch, Mangal Kalash, elephants,
   lotus, temple bells and corner ornaments. Rendered once, referenced with <use>. */

/** A pointed (ogee) arch whose edge is made of small cusps, like a Rajasthani jharokha. */
function cuspedArch(w: number, h: number, inset: number, spring: number, cusps = 7) {
  const L = inset, apexX = w / 2, apexY = inset + 6, sy = spring;
  const bez = (t: number, p0: number[], p1: number[], p2: number[], p3: number[]) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  const left = Array.from({ length: cusps + 1 }, (_, i) =>
    bez(i / cusps, [L, sy], [L, sy - (sy - apexY) * 0.62], [apexX - (apexX - L) * 0.22, sy - (sy - apexY) * 0.58], [apexX, apexY]),
  );
  const right = left.map(([x, y]) => [w - x, y]).reverse();
  const pts = [...left, ...right.slice(1)];
  let d = `M${L} ${h} V${sy.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const r = Math.hypot(x1 - x0, y1 - y0) * 0.56;
    d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return `${d} V${h}`;
}

export const ARCH_OUTER = cuspedArch(600, 860, 14, 330);
export const ARCH_INNER = cuspedArch(600, 860, 34, 342);

export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6220" />
          <stop offset=".2" stopColor="#d9b15a" />
          <stop offset=".34" stopColor="#fff1c1" />
          <stop offset=".5" stopColor="#c9973e" />
          <stop offset=".68" stopColor="#f3d68a" />
          <stop offset=".85" stopColor="#a87a2a" />
          <stop offset="1" stopColor="#e8c876" />
        </linearGradient>

        {/* Mangal Kalash, gold line art */}
        <symbol id="kalash" viewBox="0 0 200 250">
          <g fill="none" stroke="url(#foil)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {[-58, -34, -12, 12, 34, 58].map((a) => (
              <path key={a} d="M100 96 C88 78 90 50 100 30 C110 50 112 78 100 96Z" transform={`rotate(${a} 100 96)`} />
            ))}
            <ellipse cx="100" cy="64" rx="24" ry="30" fill="#5c0a1a" />
            <path d="M88 48 Q100 56 112 48 M86 62 Q100 72 114 62" strokeWidth="2" />
            <path d="M100 34 C98 24 104 18 100 10" />
            <ellipse cx="100" cy="98" rx="46" ry="9" fill="#5c0a1a" />
            <path d="M72 104 H128 L122 122 H78Z" fill="#5c0a1a" />
            <path d="M78 122 C34 140 32 218 100 230 C168 218 166 140 122 122Z" fill="#5c0a1a" />
            <path d="M58 152 Q100 168 142 152" />
            <path d="M54 172 Q100 188 146 172" strokeWidth="2" />
            <path d="M88 196 L100 184 L112 196 L100 208Z" />
            <circle cx="100" cy="196" r="3" fill="url(#foil)" />
            <path d="M60 232 H140" />
          </g>
        </symbol>

        {/* Lotus, the Jain symbol of purity */}
        <symbol id="lotus" viewBox="0 0 160 90">
          <g fill="none" stroke="url(#foil)" strokeWidth="2.4" strokeLinejoin="round">
            <path d="M80 6 C96 26 96 56 80 80 C64 56 64 26 80 6Z" fill="#5c0a1a" />
            <path d="M80 80 C70 54 52 36 30 30 C32 56 52 74 80 80Z" />
            <path d="M80 80 C90 54 108 36 130 30 C128 56 108 74 80 80Z" />
            <path d="M80 80 C56 70 30 66 6 72 C22 86 54 88 80 80Z" />
            <path d="M80 80 C104 70 130 66 154 72 C138 86 106 88 80 80Z" />
            <path d="M80 22 V66" strokeWidth="1.2" />
          </g>
        </symbol>

        {/* Royal elephant with raised trunk, facing right */}
        <symbol id="elephant" viewBox="0 0 210 160">
          <g fill="url(#foil)">
            <ellipse cx="88" cy="70" rx="64" ry="40" />
            <circle cx="150" cy="56" r="32" />
            <path d="M166 46 C188 40 200 22 194 6 C192 0 184 2 186 8 C190 22 180 34 164 36Z" />
            <path d="M174 70 C182 92 178 116 168 128 C164 133 158 130 160 124 C170 106 170 88 162 76Z" />
            <rect x="36" y="88" width="22" height="58" rx="8" />
            <rect x="64" y="94" width="22" height="54" rx="8" />
            <rect x="108" y="94" width="22" height="54" rx="8" />
            <rect x="134" y="80" width="22" height="66" rx="8" />
          </g>
          <path d="M26 62 C14 70 12 88 18 100" stroke="url(#foil)" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* saddle cloth (jhool) and details in maroon */}
          <path d="M52 36 C70 30 110 30 126 38 L130 86 C110 96 70 96 50 86Z" fill="#5c0a1a" stroke="#f3d68a" strokeWidth="2" />
          <path d="M56 46 H124 M54 78 H128" stroke="#d9b15a" strokeWidth="1.5" strokeDasharray="2 5" />
          <circle cx="90" cy="62" r="9" fill="none" stroke="#f3d68a" strokeWidth="2" />
          <circle cx="90" cy="62" r="3" fill="#f3d68a" />
          {[58, 72, 86, 100, 114, 126].map((x) => (
            <path key={x} d={`M${x} 90 l4 8 l4 -8`} fill="#d9b15a" />
          ))}
          <path d="M136 40 C126 50 126 70 140 80 C150 70 150 52 136 40Z" fill="#5c0a1a" opacity=".55" />
          <circle cx="160" cy="48" r="3" fill="#5c0a1a" />
          <path d="M150 30 L160 22 L170 30 L160 36Z" fill="#5c0a1a" stroke="#f3d68a" strokeWidth="1.5" />
          <path d="M168 66 C180 70 188 66 192 60" stroke="#fffbe8" strokeWidth="4" fill="none" strokeLinecap="round" />
        </symbol>

        {/* Temple bell (ghanti) */}
        <symbol id="bell" viewBox="0 0 40 60">
          <circle cx="20" cy="6" r="5" fill="none" stroke="url(#foil)" strokeWidth="2.5" />
          <path d="M20 11 C10 12 8 24 7 40 L4 46 H36 L33 40 C32 24 30 12 20 11Z" fill="url(#foil)" />
          <circle cx="20" cy="51" r="4.5" fill="url(#foil)" />
          <path d="M9 38 H31" stroke="#5c0a1a" strokeWidth="1.5" />
        </symbol>

        <symbol id="ringset" viewBox="0 0 120 80">
          <circle cx="47" cy="50" r="23" fill="none" stroke="url(#foil)" strokeWidth="5.5" />
          <circle cx="73" cy="50" r="23" fill="none" stroke="url(#foil)" strokeWidth="5.5" />
          <path d="M69 13 L77 13 L81 19 L73 27 L65 19Z" fill="#fff" stroke="#c9973e" strokeWidth="1.4" />
        </symbol>

        <symbol id="corner" viewBox="0 0 120 120">
          <g fill="none" stroke="url(#foil)" strokeWidth="1.8">
            <path d="M4 116 V40 C4 20 20 4 40 4 H116" />
            <path d="M14 116 V46 C14 28 28 14 46 14 H116" strokeWidth=".9" />
            <path d="M40 4 C40 26 26 40 4 40" />
            <path d="M30 30 L40 20 L50 30 L40 40Z" fill="#5c0a1a" />
            <path d="M58 30 C76 30 86 22 88 10 M30 58 C30 76 22 86 10 88" strokeWidth="1.1" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Use({ id, className, viewBox }: { id: string; className?: string; viewBox: string }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export const Rings = ({ className }: { className?: string }) => <Use id="ringset" viewBox="0 0 120 80" className={className} />;
export const Corner = ({ className }: { className?: string }) => <Use id="corner" viewBox="0 0 120 120" className={className} />;
export const Kalash = ({ className }: { className?: string }) => <Use id="kalash" viewBox="0 0 200 250" className={className} />;
export const Lotus = ({ className }: { className?: string }) => <Use id="lotus" viewBox="0 0 160 90" className={className} />;
export const Elephant = ({ className }: { className?: string }) => <Use id="elephant" viewBox="0 0 210 160" className={className} />;

const BELL_LEN = [26, 46, 66, 46, 86, 46, 66, 46, 26];

/** A row of gold temple bells hanging from a gold band. */
export function Bells({ count = 9 }: { count?: number }) {
  return (
    <div className="bells" aria-hidden="true">
      <div className="bells-band" />
      <div className="bells-row">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className="bell" style={{ ["--len" as string]: `${BELL_LEN[i % 9]}px`, animationDelay: `${-(i % 5) * 0.5}s` }}>
            <i />
            <svg viewBox="0 0 40 60"><use href="#bell" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** A thin gold divider with a small lotus in the middle. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <i />
      <Lotus className="divider-lotus" />
      <i />
    </div>
  );
}
