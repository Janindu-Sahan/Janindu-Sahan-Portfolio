const SPARKLES = [
  { x: 40, y: 78, size: 1.2, delay: 0 },
  { x: 24, y: 92, size: 0.8, delay: 0.5 },
  { x: 14, y: 70, size: 0.6, delay: 0.9 },
  { x: 48, y: 100, size: 0.7, delay: 1.3 },
  { x: 4, y: 86, size: 0.5, delay: 0.3 },
];

function Reindeer({ x, y, lead }: { x: number; y: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      {/* Far legs */}
      <g fill="none" stroke="#6b3f22" strokeWidth="3">
        <path d="M18 36 L7 44 L-3 42" />
        <path d="M45 37 L53 47 L49 55" />
      </g>

      {/* Body, neck and head in one silhouette */}
      <path
        d="M10 29 C14 22 28 23 38 24 C44 22 47 14 52 9 C56 6 62 8 68 13 C71 16 68 19 64 18 L57 18 C55 25 54 34 46 39 C36 44 22 39 14 39 C9 37 7 33 10 29 Z"
        fill="url(#santa-deer)"
      />
      <path d="M10 29 L4 24 L12 26 Z" fill="#f5e6d3" />
      <path d="M53 9 L47 3 L57 8 Z" fill="#8a532c" />

      {/* Antlers */}
      <path
        d="M56 8 C54 0 48 -3 45 -10 M51 -1 L44 -1 M48 -5 L50 -11 M60 8 C62 0 68 -1 70 -9 M64 1 L71 1 M68 -3 L65 -10"
        fill="none"
        stroke="url(#santa-gold)"
        strokeWidth="1.8"
      />

      {/* Near legs */}
      <g fill="none" stroke="#9a5f33" strokeWidth="3.4">
        <path d="M16 37 L9 49 L-1 52" />
        <path d="M43 38 L56 42 L58 51" />
      </g>

      <circle cx="59" cy="12" r="1.3" fill="#1f130a" />
      {lead && <circle cx="69" cy="15" r="6" fill="url(#santa-glow)" />}
      <circle cx="69" cy="15" r="2.4" fill={lead ? '#ff3b3b' : '#2b1a10'} />

      {/* Collar and bell */}
      <path d="M41 23 C45 27 50 28 55 27" fill="none" stroke="#c8102e" strokeWidth="3" />
      <circle cx="49" cy="31" r="2.4" fill="url(#santa-gold)" />
    </g>
  );
}

/** Purely decorative, facing right. The parent controls size and motion. */
export function SantaSleigh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -4 320 124" className={className}>
      <defs>
        <linearGradient id="santa-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f43f5e" />
          <stop offset="0.45" stopColor="#be123c" />
          <stop offset="1" stopColor="#5e071c" />
        </linearGradient>
        <linearGradient id="santa-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#f5b301" />
          <stop offset="1" stopColor="#b7791f" />
        </linearGradient>
        <linearGradient id="santa-deer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b97a45" />
          <stop offset="1" stopColor="#7c4a26" />
        </linearGradient>
        <linearGradient id="santa-sack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#065f46" />
        </linearGradient>
        <radialGradient id="santa-glow">
          <stop offset="0" stopColor="#ff6b6b" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff6b6b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sparkle trail */}
      <g fill="url(#santa-gold)">
        {SPARKLES.map((sparkle) => (
          <g key={sparkle.x} transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.size})`}>
            <path
              className="santa-sparkle"
              style={{ animationDelay: `${sparkle.delay}s` }}
              d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z"
            />
          </g>
        ))}
      </g>

      {/* Reins */}
      <path
        d="M119 60 C142 74 160 66 187 62 C215 70 236 62 271 56"
        fill="none"
        stroke="url(#santa-gold)"
        strokeWidth="1.5"
      />

      <Reindeer x={146} y={34} />
      <Reindeer x={230} y={28} lead />

      {/* Gift sack and boxes */}
      <path d="M62 68 C50 50 58 34 74 36 L72 27 L80 33 L88 28 L85 37 C98 40 98 56 90 70 Z" fill="url(#santa-sack)" />
      <path d="M72 36 Q79 39 86 36" fill="none" stroke="url(#santa-gold)" strokeWidth="2.5" />
      <g transform="rotate(-12 64 58)">
        <rect x="56" y="49" width="17" height="17" rx="2" fill="#2563eb" />
        <path d="M64.5 49 V66 M56 56 H73" stroke="url(#santa-gold)" strokeWidth="2.5" />
      </g>

      {/* Santa: coat, hat, face, beard and arm */}
      <path d="M86 72 C86 52 92 43 104 43 C115 43 121 54 120 72 Z" fill="url(#santa-body)" />
      <path d="M97 27 C92 16 81 20 71 27 C81 26 87 29 93 35 L112 30 C110 20 103 19 97 27 Z" fill="url(#santa-body)" />
      <circle cx="71" cy="27" r="4" fill="#fff" stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx="104" cy="37" r="9" fill="#f6cba8" />
      <rect x="93" y="27" width="22" height="6" rx="3" fill="#fff" stroke="#cbd5e1" strokeWidth="0.8" transform="rotate(-8 104 30)" />
      <path d="M94 39 C93 52 103 58 110 55 C116 52 117 45 114 39 C110 44 101 44 94 39 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="0.8" />
      <path d="M103 41 Q108 38 114 41 Q109 45 103 41 Z" fill="#e8eef5" />
      <circle cx="108" cy="35" r="1.4" fill="#1f2937" />
      <circle cx="113" cy="39" r="2.2" fill="#f08a7a" />
      <path d="M102 55 Q108 66 119 60" fill="none" stroke="#be123c" strokeWidth="7" strokeLinecap="round" />
      <circle cx="120" cy="60" r="3.8" fill="#14532d" />

      {/* Sleigh body with gold trim and a gloss highlight */}
      <path
        d="M54 54 C62 54 66 68 80 70 L118 70 C128 69 128 54 140 52 C150 51 152 62 144 64 C150 82 136 95 120 95 L82 95 C62 95 52 78 54 54 Z"
        fill="url(#santa-body)"
        stroke="url(#santa-gold)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M64 72 C72 82 84 80 100 79 C116 78 130 78 139 70" fill="none" stroke="url(#santa-gold)" strokeWidth="2" strokeLinecap="round" />
      <path d="M61 63 C64 74 71 77 82 76" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 82 l2 4.5 5 .5 -3.700 3.200 1.200 4.800 -4.500 -2.600 -4.500 2.600 1.200 -4.800 -3.700 -3.200 5 -.5z" fill="url(#santa-gold)" />

      {/* Runner */}
      <path
        d="M80 95 L76 107 M120 95 L126 107 M56 106 C62 108 68 108 76 108 L130 108 C148 108 158 98 152 90 C147 85 140 91 146 95"
        fill="none"
        stroke="url(#santa-gold)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
