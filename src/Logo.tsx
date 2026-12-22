/** Пиксельный знак VEXORA — фиолетовый космический пришелец без плашки. */
export function LogoMark({ size = 30 }: { size?: number }) {
  const rows = [
    "000010000010000",
    "000011000110000",
    "000001111100000",
    "000111111111000",
    "001111111111100",
    "011111111111110",
    "011101111101110",
    "111101111101111",
    "111111111111111",
    "111111111111111",
    "011111111111110",
    "001101111011000",
    "001101111011000",
    "000011000110000",
  ];
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 15 14"
      role="img"
      aria-label="VEXORA"
      shapeRendering="crispEdges"
    >
      {rows.flatMap((row, y) =>
        row.split("").flatMap((pixel, x) =>
          pixel === "1"
            ? [
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width="1"
                  height="1"
                  fill={
                    y === 6 || y === 7 || y === 8
                      ? x >= 4 && x <= 5 || x >= 9 && x <= 10
                        ? "#171126"
                        : "#a77aff"
                      : "#a77aff"
                  }
                />,
              ]
            : [],
        ),
      )}
    </svg>
  );
}

/** Полный логотип: пиксельный знак и слово VEXORA. */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">VEXORA</span>
    </span>
  );
}
