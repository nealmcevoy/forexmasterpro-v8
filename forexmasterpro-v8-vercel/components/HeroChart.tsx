/**
 * Decorative hero illustration: a stylised Sydney session range with a
 * breakout. Purely illustrative — it plots no real trade data and no figures.
 */
export default function HeroChart() {
  return (
    <div className="hero-visual" role="img" aria-label="Decorative illustration of a Sydney session range breaking out">
      <svg viewBox="0 0 560 300" width="560" height="300" aria-hidden="true">
        <defs>
          <linearGradient id="hc-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#12294d" />
            <stop offset="100%" stopColor="#0b1e3a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="300" rx="14" fill="url(#hc-bg)" />
        {/* Sydney session range */}
        <rect x="56" y="70" width="220" height="150" rx="8" fill="none" stroke="#c9a227" strokeWidth="2" strokeDasharray="7 6" />
        <text x="66" y="92" fill="#e6c65a" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">Sydney range</text>
        {/* Candles inside the range */}
        <g stroke="#8fa3bd" strokeWidth="2">
          <line x1="90" y1="150" x2="90" y2="196" /><line x1="120" y1="132" x2="120" y2="180" /><line x1="150" y1="158" x2="150" y2="204" /><line x1="180" y1="140" x2="180" y2="182" /><line x1="210" y1="164" x2="210" y2="206" /><line x1="240" y1="146" x2="240" y2="188" />
        </g>
        <g>
          <rect x="83" y="160" width="14" height="26" rx="2" fill="#e5484d" />
          <rect x="113" y="142" width="14" height="26" rx="2" fill="#2fbf71" />
          <rect x="143" y="168" width="14" height="26" rx="2" fill="#e5484d" />
          <rect x="173" y="150" width="14" height="22" rx="2" fill="#2fbf71" />
          <rect x="203" y="174" width="14" height="22" rx="2" fill="#e5484d" />
          <rect x="233" y="156" width="14" height="22" rx="2" fill="#2fbf71" />
        </g>
        {/* Breakout candles rising out of the range */}
        <g stroke="#8fa3bd" strokeWidth="2">
          <line x1="300" y1="118" x2="300" y2="164" /><line x1="340" y1="92" x2="340" y2="138" /><line x1="380" y1="66" x2="380" y2="112" /><line x1="420" y1="48" x2="420" y2="92" /><line x1="460" y1="34" x2="460" y2="76" />
        </g>
        <g>
          <rect x="293" y="128" width="14" height="26" rx="2" fill="#2fbf71" />
          <rect x="333" y="102" width="14" height="26" rx="2" fill="#2fbf71" />
          <rect x="373" y="76" width="14" height="26" rx="2" fill="#2fbf71" />
          <rect x="413" y="58" width="14" height="24" rx="2" fill="#2fbf71" />
          <rect x="453" y="44" width="14" height="24" rx="2" fill="#2fbf71" />
        </g>
        {/* Breakout level and target */}
        <line x1="40" y1="70" x2="520" y2="70" stroke="#e6c65a" strokeWidth="1.5" strokeDasharray="4 5" />
        <text x="470" y="58" fill="#e6c65a" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">Breakout</text>
        <line x1="40" y1="30" x2="520" y2="30" stroke="#2fbf71" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.7" />
        <text x="480" y="22" fill="#7ed6a5" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">Target</text>
        {/* Gold swoosh under the breakout */}
        <path d="M276 220 Q 360 190 500 60" fill="none" stroke="#c9a227" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </svg>
    </div>
  );
}
