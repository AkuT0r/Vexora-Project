/**
 * Логотип VEXORA: фиолетовый знак с жёлтым искрами-звёздами.
 * Используется в шапке, подвале и фавиконе (index.html).
 */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="VEXORA"
    >
      <defs>
        <linearGradient id="vx-badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5cff" />
          <stop offset="1" stopColor="#5433e0" />
        </linearGradient>
        <linearGradient id="vx-star" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe98a" />
          <stop offset="1" stopColor="#ffc63a" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#vx-badge)" />
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        fill="none"
        stroke="#ffffff40"
        strokeWidth="1"
      />
      <path
        d="M15.6 6.4c1.1 5.1 3.4 7.4 8.5 8.5-5.1 1.1-7.4 3.4-8.5 8.5-1.1-5.1-3.4-7.4-8.5-8.5 5.1-1.1 7.4-3.4 8.5-8.5z"
        fill="url(#vx-star)"
      />
      <path
        d="M24.6 5.4c.35 1.7 1.15 2.5 2.85 2.85-1.7.35-2.5 1.15-2.85 2.85-.35-1.7-1.15-2.5-2.85-2.85 1.7-.35 2.5-1.15 2.85-2.85z"
        fill="#fff0b0"
      />
      <path
        d="M7.4 21.2c.28 1.35.92 2 2.27 2.27-1.35.28-2 .92-2.27 2.27-.28-1.35-.92-2-2.27-2.27 1.35-.28 2-.92 2.27-2.27z"
        fill="#ffd75e"
        opacity="0.9"
      />
    </svg>
  );
}

/** Полный логотип: знак + слово. Для шапки/подвала текст набирает шрифт Unbounded. */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">VEXORA</span>
    </span>
  );
}
