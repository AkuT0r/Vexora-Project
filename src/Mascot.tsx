/** Векс — жёлтый пиксельный питомец VEXORA, показывается в разделе «Игры». */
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
      shapeRendering="crispEdges"
    >
      <ellipse className="mascot-shadow" cx="80" cy="163" rx="43" ry="6" />
      <g className="mascot-float">
        {/* Антенна и пиксельная искра */}
        <rect x="77" y="20" width="7" height="16" fill="#f3b52f" />
        <rect x="81" y="13" width="7" height="7" fill="#b695ff" />
        <rect x="74" y="6" width="7" height="7" fill="#b695ff" />
        <rect x="88" y="6" width="7" height="7" fill="#b695ff" />
        <rect x="81" y="0" width="7" height="6" fill="#b695ff" />
        <rect x="81" y="13" width="7" height="7" fill="#ffd857" />

        {/* Голова с характерным ступенчатым силуэтом */}
        <path
          d="M48 35h14V28h38v7h14v7h7v14h7v35h-7v14h-14v7H55v-7H41V98h-7V56h7V42h7z"
          fill="#ffd84d"
        />
        <path d="M48 42h14v-7h36v7h14v7h7v14h7v28h-7v14H55v-7H41V56h7z" fill="#ffc632" />
        <path d="M48 42h14v-7h36v7h14v7h7v14H41V49h7z" fill="#ffe36a" />
        {/* Лицо-экран */}
        <path d="M55 49h50v7h7v29h-7v7H55v-7h-7V56h7z" fill="#282044" />
        <g className="mascot-eyes">
          <rect x="62" y="62" width="8" height="15" fill="#b9a2ff" />
          <rect x="91" y="62" width="8" height="15" fill="#b9a2ff" />
          <rect x="65" y="64" width="3" height="8" fill="#fff4c0" />
          <rect x="94" y="64" width="3" height="8" fill="#fff4c0" />
        </g>
        <rect x="76" y="84" width="8" height="4" fill="#ffb83e" />
        {/* Руки */}
        <path d="M34 103h14v7h7v21h-7v7H34v-7h-7v-21h7z" fill="#f2a929" />
        <g className="mascot-arm">
          <path d="M112 103h14v7h7v21h-7v7h-14v-7h-7v-21h7z" fill="#ffc632" />
          <rect x="126" y="96" width="7" height="7" fill="#ffe36a" />
          <rect x="133" y="89" width="7" height="7" fill="#ffe36a" />
          <rect x="140" y="82" width="7" height="7" fill="#ffe36a" />
        </g>
        {/* Корпус и фиолетовая пиксельная эмблема */}
        <path d="M48 117h14v-7h36v7h14v7h7v22h-7v7H48v-7h-7v-22h7z" fill="#ffd13b" />
        <path d="M62 117h36v7h7v15H55v-15h7z" fill="#eaa52a" />
        <rect x="69" y="124" width="8" height="8" fill="#805de5" />
        <rect x="77" y="132" width="8" height="8" fill="#805de5" />
        <rect x="85" y="124" width="8" height="8" fill="#805de5" />
        {/* Ноги и ботинки */}
        <path d="M55 146h18v9h-7v8H48v-8h7z" fill="#f2ad2b" />
        <path d="M87 146h18v9h7v8H80v-8h7z" fill="#f2ad2b" />
        <rect x="48" y="156" width="18" height="7" fill="#7652c9" />
        <rect x="88" y="156" width="18" height="7" fill="#7652c9" />
      </g>
    </svg>
  );
}
