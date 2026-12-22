type PixelTone = "snowflake-blue" | "snowflake-white";

const points = new Map<string, { x: number; y: number; tone: PixelTone }>();
const center = 10;
const directions = [
  { x: 0, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
  { x: -1, y: 1 },
  { x: -1, y: 0 },
  { x: -1, y: -1 },
];
const put = (x: number, y: number, tone: PixelTone) => {
  if (x >= 0 && x < 21 && y >= 0 && y < 21) {
    const key = `${x}-${y}`;
    if (tone === "snowflake-white" || !points.has(key)) points.set(key, { x, y, tone });
  }
};
const sign = (n: number) => Math.sign(n);

for (const direction of directions) {
  for (let step = 2; step <= 10; step++) {
    put(
      center + direction.x * step,
      center + direction.y * step,
      step <= 3 ? "snowflake-white" : "snowflake-blue",
    );
  }
  const perpendicular = { x: -direction.y, y: direction.x };
  const branches = [
    { x: sign(direction.x + perpendicular.x), y: sign(direction.y + perpendicular.y) },
    { x: sign(direction.x - perpendicular.x), y: sign(direction.y - perpendicular.y) },
  ];
  for (const { step, length } of [
    { step: 5, length: 2 },
    { step: 7, length: 1 },
  ]) {
    const branchRoot = {
      x: center + direction.x * step,
      y: center + direction.y * step,
    };
    for (const branch of branches) {
      for (let part = 1; part <= length; part++) {
        put(
          branchRoot.x + branch.x * part,
          branchRoot.y + branch.y * part,
          part === 1 ? "snowflake-white" : "snowflake-blue",
        );
      }
    }
  }
}

const cells = Array.from(points.values());

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <span className="snowfall-flake" key={index}>
          <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
            {cells.map(({ x, y, tone }) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="1"
                height="1"
                className={tone}
              />
            ))}
          </svg>
        </span>
      ))}
    </div>
  );
}
