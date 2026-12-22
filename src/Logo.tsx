/** Знак VEXORA: объёмная буква V в космической рамке с бирюзовым акцентом. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Знак VEXORA"
    >
      <rect
        x="2.5"
        y="2.5"
        width="43"
        height="43"
        rx="14"
        fill="#17152b"
        stroke="#514174"
        strokeWidth="1.5"
      />
      <path
        d="M11 17c2.1-5.3 7.4-9.1 13.5-9.7"
        fill="none"
        stroke="#65decf"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <path
        d="m14.5 14.5 8.1 19h2.8l8.1-19"
        fill="none"
        stroke="#9c79ff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m15.2 14.2 8.6 19.5m9-19.5-8.6 19.5"
        fill="none"
        stroke="#e3d8ff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity=".72"
      />
      <path
        d="M9.5 15h4v-2.7h4.2v-2.1h4.5v2h4.1v2.5h4.5v-1.8h4.1v2h3.3v2.1h-4.5v-1.2h-4v1.6h-4.6v-1.8h-4.3v1.5h-4.5v1.8h-4.7v-1.6h-2.1z"
        fill="#f1f5ff"
      />
      <path d="M12 12h2v2h-2zm16-1h2v2h-2zm6 3h2v2h-2z" fill="#fff" />
      <circle cx="24" cy="34.7" r="2.4" fill="#69e2d2" />
      <path d="m36 8 .9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#ffdc82" />
      <circle cx="11.5" cy="36.5" r="1.25" fill="#bca5ff" />
    </svg>
  );
}

/** Полный логотип: геометрический знак и фирменное написание VEXORA. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">VEXORA</span>
    </span>
  );
}
