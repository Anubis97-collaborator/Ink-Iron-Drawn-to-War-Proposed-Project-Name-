import { DECK_1987_ROSTER, type ColdWarUnitId } from "../../data/coldWar1987";

const BASE_URL =
  typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : "/";

const UNIT_INSIGNIA_BY_ID = Object.fromEntries(
  DECK_1987_ROSTER.map((u) => [
    u.id,
    {
      src: `${BASE_URL}${u.insigniaUrl}`,
      alt: u.insigniaAlt,
    },
  ])
) as Record<ColdWarUnitId, { src: string; alt: string }>;

export function UnitBadge1987({
  type,
  className = "w-7 h-7",
}: {
  type: ColdWarUnitId;
  className?: string;
}) {
  const emblem = UNIT_INSIGNIA_BY_ID[type];
  return (
    <img
      src={emblem.src}
      alt={emblem.alt}
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
      loading="lazy"
    />
  );
}

export function AbramsTacticalPlateSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 240" className={className} role="img" aria-label="1987 2nd Armored Division M1A1 Abrams Fulda Gap thermal gunnery tactical illustration">
      <defs>
        <linearGradient id="cw87AbramsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141c1a" />
          <stop offset="62%" stopColor="#26332c" />
          <stop offset="100%" stopColor="#151915" />
        </linearGradient>
        <linearGradient id="cw87AbramsGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e29a3b" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e29a3b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="420" height="240" fill="url(#cw87AbramsSky)" />
      {/* Misty Fulda Pine Ridge */}
      <path d="M0 150 L28 118 L54 146 L86 108 L114 144 L152 102 L182 146 L230 112 L274 148 L320 110 L365 144 L420 116 L420 240 L0 240 Z" fill="#1a241d" />
      <rect y="176" width="420" height="64" fill="#131712" />
      {/* Thermal Crosshair Reticle */}
      <g stroke="#5ce075" strokeOpacity="0.45" strokeWidth="1">
        <line x1="210" y1="18" x2="210" y2="222" strokeDasharray="4 5" />
        <line x1="24" y1="120" x2="396" y2="120" strokeDasharray="4 5" />
        <circle cx="210" cy="120" r="54" fill="none" />
      </g>
      {/* M1A1 Abrams Silhouette */}
      <g transform="translate(46, 108)">
        <rect x="18" y="42" width="186" height="32" rx="12" fill="#2e3528" stroke="#858f74" strokeWidth="2" />
        {[34, 60, 86, 112, 138, 164, 188].map((cx) => (
          <circle key={cx} cx={cx} cy="58" r="10" fill="#1d2219" stroke="#6f7860" strokeWidth="1.5" />
        ))}
        <path d="M10 38 L216 32 L226 48 L6 48 Z" fill="#46513c" stroke="#9aa486" strokeWidth="1.5" />
        {/* Angular M1A1 Turret */}
        <path d="M46 10 L158 6 L186 24 L170 36 L40 36 Z" fill="#546049" stroke="#b9c3a2" strokeWidth="1.8" />
        {/* Goofy CVC Commander Silhouette at Hatch */}
        <circle cx="96" cy="2" r="9" fill="#3a4332" stroke="#e29a3b" strokeWidth="1.5" />
        <path d="M84 0 Q78 8 83 12" fill="none" stroke="#181b15" strokeWidth="4" strokeLinecap="round" />
        <path d="M108 0 Q114 8 109 12" fill="none" stroke="#181b15" strokeWidth="4" strokeLinecap="round" />
        {/* 120mm M256 Smoothbore Barrel & Sabot Muzzle Flash */}
        <rect x="172" y="15" width="118" height="6" fill="#6d7960" stroke="#cdd6b6" strokeWidth="1" />
        <rect x="216" y="13.5" width="22" height="9" rx="2" fill="#4e5844" />
        <polygon points="290,18 355,6 325,18 362,18 325,22 352,32" fill="url(#cw87AbramsGlow)" />
      </g>
      <text x="16" y="24" fill="#5ce075" fontFamily="monospace" fontSize="10" fontWeight="700">
        2ND ARMORED · M60A3 TTS → M1A1 ABRAMS · 120MM APFSDS
      </text>
      <text x="16" y="224" fill="#e29a3b" fontFamily="monospace" fontSize="9.5" fontWeight="700">
        GERMANY → CZECH → HUNGARY → POLAND → BALTIC CORRIDOR
      </text>
    </svg>
  );
}
