/**
 * Векс — жёлтый питомец VEXORA.
 * Мягкий персонаж с антенной-искрой: подмигивает, машет рукой и покачивается.
 * Анимации отключаются на уровне CSS при prefers-reduced-motion.
 */
export function Mascot({
  className = "",
  title = "Векс — питомец VEXORA",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      className={"mascot " + className}
      viewBox="0 0 160 172"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="vx-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe266" />
          <stop offset="1" stopColor="#ffb62d" />
        </linearGradient>
      </defs>
      <ellipse className="mascot-shadow" cx="80" cy="164" rx="42" ry="6" />
      <g className="mascot-float">
        {/* лапы */}
        <ellipse cx="60" cy="152" rx="15" ry="8" fill="#f0a72b" />
        <ellipse cx="100" cy="152" rx="15" ry="8" fill="#f0a72b" />
        <ellipse
          cx="30"
          cy="106"
          rx="11"
          ry="18"
          fill="#ffc93c"
          transform="rotate(-14 30 106)"
        />
        {/* тело */}
        <ellipse cx="80" cy="95" rx="52" ry="55" fill="url(#vx-body)" />
        <ellipse cx="60" cy="68" rx="22" ry="14" fill="#fff0a8" opacity=".5" />
        {/* фиолетовая косынка VEXORA */}
        <path
          d="M36 122 Q80 140 124 122 L121 135 Q80 153 39 135 Z"
          fill="#6d4bf6"
        />
        <circle cx="80" cy="138" r="5" fill="#ffd75e" />
        {/* антенна с искрой */}
        <path
          d="M84 44 C 93 27 101 21 109 17"
          stroke="#3b2a0d"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle className="mascot-glow" cx="113" cy="12" r="9" fill="#a78bff" />
        <path
          className="mascot-tip"
          d="M113 4.5c.6 3.4 2.1 4.9 5.5 5.5-3.4.6-4.9 2.1-5.5 5.5-.6-3.4-2.1-4.9-5.5-5.5 3.4-.6 4.9-2.1 5.5-5.5z"
          fill="#ffd75e"
        />
        {/* лицо */}
        <g className="mascot-eyes">
          <ellipse cx="64" cy="88" rx="7.5" ry="9.5" fill="#3b2a0d" />
          <ellipse cx="97" cy="88" rx="7.5" ry="9.5" fill="#3b2a0d" />
          <circle cx="66.6" cy="84.6" r="2.6" fill="#fff" />
          <circle cx="99.6" cy="84.6" r="2.6" fill="#fff" />
        </g>
        <ellipse cx="48" cy="103" rx="8.5" ry="5" fill="#ff8f5c" opacity=".8" />
        <ellipse cx="113" cy="103" rx="8.5" ry="5" fill="#ff8f5c" opacity=".8" />
        <path
          d="M72 104 Q80.5 114 89 104"
          stroke="#3b2a0d"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* машущая рука */}
        <g className="mascot-arm">
          <ellipse
            cx="133"
            cy="104"
            rx="11"
            ry="18"
            fill="#ffc93c"
            transform="rotate(15 133 104)"
          />
        </g>
      </g>
    </svg>
  );
}
