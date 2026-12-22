import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bomb,
  FastForward,
  Flag,
  Pause,
  Play,
  RotateCw,
  StepForward,
  Timer,
} from "lucide-react";
import { CodeTrace, type TraceLine } from "./CodeTrace";

const W = 9,
  H = 9,
  MINES = 10;
const DIRS = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

type Cell = { mine: boolean; open: boolean; flag: boolean; near: number };
type Step = {
  line: number;
  text: string;
  hi?: number[];
  dead?: boolean;
  apply?: (g: Cell[][]) => void;
};

/** Код, который реально исполняется: каждая строка трассируется отдельно. */
const CODE = [
  "const DIRS = [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];",
  "",
  "// Открываем клетку и, если вокруг пусто, — всех соседей",
  "function reveal(x, y) {",
  "  const cell = grid[y][x];",
  "  if (cell.open || cell.flag) return;",
  "  cell.open = true;",
  "  if (cell.mine) return gameOver();",
  "  let near = 0;",
  "  for (const [dx, dy] of DIRS)",
  "    if (grid[y+dy]?.[x+dx]?.mine) near++;",
  "  cell.near = near;",
  "  if (near > 0) return;",
  "  for (const [dx, dy] of DIRS)",
  "    reveal(x + dx, y + dy);",
  "}",
];

const idx = (x: number, y: number) => y * W + x;
const clone = (g: Cell[][]) => g.map((r) => r.map((c) => ({ ...c })));
const empty = (): Cell[][] =>
  Array.from({ length: H }, () =>
    Array.from({ length: W }, () => ({
      mine: false,
      open: false,
      flag: false,
      near: 0,
    })),
  );

function placeMines(g: Cell[][], sx: number, sy: number) {
  const banned = new Set<number>();
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const nx = sx + dx,
        ny = sy + dy;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H) banned.add(idx(nx, ny));
    }
  let n = 0;
  while (n < MINES) {
    const i = Math.floor(Math.random() * H * W),
      x = i % W,
      y = Math.floor(i / W);
    if (banned.has(i) || g[y][x].mine) continue;
    g[y][x].mine = true;
    n++;
  }
}

/**
 * Строит трассировку вызова reveal(x, y): каждый шаг знает строку кода,
 * рассказ для Векса и изменение поля, которое применится при проигрывании.
 * Первый клик объясняется подробно, дальняя рекурсия — компактно,
 * чтобы объяснение оставалось читаемым.
 */
export function buildTrace(grid: Cell[][], rx: number, ry: number) {
  const steps: Step[] = [];
  const g = clone(grid);
  const around = (x: number, y: number) =>
    DIRS.map(([dx, dy]) => [x + dx, y + dy]).filter(
      ([nx, ny]) => nx >= 0 && ny >= 0 && nx < W && ny < H,
    );
  steps.push({
    line: 4,
    text: `reveal(${rx}, ${ry}) → вызов функции`,
    hi: [idx(rx, ry)],
  });

  const visit = (x: number, y: number, detailed: boolean) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = idx(x, y),
      c = g[y][x];
    if (detailed)
      steps.push({ line: 5, text: `grid[${y}][${x}] → берём клетку`, hi: [i] });
    if (c.open) {
      steps.push({
        line: 6,
        text: `cell.open === true → return: клетка уже открыта`,
        hi: [i],
      });
      return;
    }
    if (c.flag) {
      steps.push({
        line: 6,
        text: `cell.flag === true → return: тут стоит флаг`,
        hi: [i],
      });
      return;
    }
    // строка 7: открытие (в подробном режиме — отдельным шагом)
    if (detailed)
      steps.push({
        line: 7,
        text: `cell.open = true → открываем [${x}, ${y}]`,
        hi: [i],
        apply: (gg) => {
          gg[y][x].open = true;
        },
      });
    // строка 8: мина
    if (c.mine) {
      if (!detailed)
        steps.push({
          line: 7,
          text: `открываем [${x}, ${y}]`,
          hi: [i],
          apply: (gg) => {
            gg[y][x].open = true;
          },
        });
      steps.push({
        line: 8,
        text: `cell.mine === true → gameOver(): мина взорвалась!`,
        hi: [i],
        dead: true,
      });
      g[y][x].open = true;
      return;
    }
    // строки 9–11: перебор DIRS — считаем мины вокруг
    let near = 0;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx,
        ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && g[ny][nx].mine) near++;
    }
    g[y][x].open = true;
    g[y][x].near = near;
    if (detailed) {
      steps.push({
        line: 9,
        text: `near = 0 — считаем мины среди 8 соседей`,
        hi: [i],
      });
      steps.push({
        line: 11,
        text: `перебор DIRS: мин вокруг — ${near}`,
        hi: around(x, y).map(([nx, ny]) => idx(nx, ny)),
      });
      steps.push({
        line: 12,
        text: `cell.near = ${near}`,
        hi: [i],
        apply: (gg) => {
          gg[y][x].near = near;
        },
      });
    } else {
      steps.push({
        line: 7,
        text: `открываем [${x}, ${y}] → мин рядом: ${near}`,
        hi: [i],
        apply: (gg) => {
          gg[y][x].open = true;
          gg[y][x].near = near;
        },
      });
    }
    // строка 13: число останавливает рекурсию
    if (near > 0) {
      steps.push({
        line: 13,
        text: `near (${near}) > 0 → return: рисуем число, дальше не идём`,
        hi: [i],
      });
      return;
    }
    steps.push({
      line: 14,
      text: `near === 0 → пусто: заходим к 8 соседям`,
      hi: around(x, y).map(([nx, ny]) => idx(nx, ny)),
    });
    let skipped = 0;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx,
        ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const nc = g[ny][nx];
      if (nc.open || nc.flag) {
        if (detailed)
          steps.push({
            line: 6,
            text: nc.flag
              ? `[${nx}, ${ny}] стоит флаг → return`
              : `[${nx}, ${ny}] уже открыта → return`,
            hi: [idx(nx, ny)],
          });
        else skipped++;
        continue;
      }
      visit(nx, ny, false);
    }
    if (skipped)
      steps.push({
        line: 6,
        text: `${skipped} соседей уже открыты → return ×${skipped}`,
      });
  };

  visit(rx, ry, true);
  return steps;
}

const NUM = ["", "#7fb3ff", "#5fe0a0", "#ff7b8a", "#9db4ff", "#ff9d6b", "#6fe3e3", "#e6e6f5", "#b9b9cf"];

export function Minesweeper({ go }: { go: (p: string) => void }) {
  const [grid, setGrid] = useState<Cell[][]>(empty);
  const [trace, setTrace] = useState<Step[]>([]);
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<"new" | "play" | "won" | "lost">("new");
  const [log, setLog] = useState<TraceLine[]>([]);
  const [flagMode, setFlagMode] = useState(false);
  const [secs, setSecs] = useState(0);
  const [boom, setBoom] = useState<number | null>(null);
  const ended = status === "won" || status === "lost";
  const busy = pos < trace.length;

  useEffect(() => {
    if (status !== "play") return;
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [status]);

  function runStep() {
    if (pos >= trace.length) return;
    const st = trace[pos];
    const ng = clone(grid);
    st.apply?.(ng);
    setGrid(ng);
    setLog((l) => [...l.slice(-90), { line: st.line, text: st.text }]);
    const np = pos + 1;
    setPos(np);
    if (st.dead) {
      setPlaying(false);
      setStatus("lost");
      setBoom(st.hi?.[0] ?? null);
      return;
    }
    if (np >= trace.length) {
      setPlaying(false);
      if (ng.every((row) => row.every((c) => c.mine || c.open)))
        setStatus("won");
    }
  }

  useEffect(() => {
    if (!playing || pos >= trace.length) return;
    const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(runStep, fast ? 0 : 130);
    return () => window.clearTimeout(t);
  });

  function runAll() {
    let g = clone(grid),
      dead = false,
      next = pos;
    const entries: TraceLine[] = [];
    while (next < trace.length) {
      const st = trace[next];
      st.apply?.(g);
      entries.push({ line: st.line, text: st.text });
      next++;
      if (st.dead) {
        dead = true;
        setBoom(st.hi?.[0] ?? null);
        break;
      }
    }
    setPlaying(false);
    setGrid(g);
    setLog((l) => [...l, ...entries].slice(-90));
    setPos(next);
    if (dead) setStatus("lost");
    else if (g.every((row) => row.every((c) => c.mine || c.open)))
      setStatus("won");
  }

  function reset() {
    setGrid(empty());
    setTrace([]);
    setPos(0);
    setPlaying(false);
    setStatus("new");
    setLog([]);
    setSecs(0);
    setBoom(null);
    setFlagMode(false);
  }

  function toggleFlag(x: number, y: number) {
    if (ended || busy || grid[y][x].open) return;
    const ng = clone(grid);
    ng[y][x].flag = !ng[y][x].flag;
    setGrid(ng);
    setLog((l) =>
      [
        ...l.slice(-90),
        {
          line: 6,
          text: `флаг [${x}, ${y}] → ${ng[y][x].flag ? "поставлен" : "снят"} (вне reveal)`,
        },
      ],
    );
  }

  function click(x: number, y: number) {
    if (ended || busy) return;
    if (flagMode) return toggleFlag(x, y);
    if (grid[y][x].flag) return;
    let g = grid;
    if (status === "new") {
      g = clone(grid);
      placeMines(g, x, y);
      setGrid(g);
      setSecs(0);
    }
    setTrace(buildTrace(g, x, y));
    setPos(0);
    setBoom(null);
    setStatus("play");
    setPlaying(true);
  }

  const flags = grid.flat().filter((c) => c.flag).length;
  const cur = trace[pos - 1];
  const narration = status === "won"
    ? "🎉 Все безопасные клетки открыты: рекурсия дошла до конца. Победа!"
    : cur?.text ??
      (status === "new"
        ? "Кликни по клетке — и смотри, как reveal() выполняется строка за строкой."
        : "Ход выполнен. Выбери следующую клетку.");
  const hi = new Set(trace[pos - 1]?.hi ?? []);

  return (
    <>
      <button className="back" onClick={() => go("games")}>
        <ArrowLeft size={18} /> Мини-игры
      </button>
      <h1>Сапёр</h1>
      <p>
        Клик по клетке запускает функцию <b>reveal()</b>. Панель справа
        подсвечивает строку, которая выполняется прямо сейчас, а Векс
        объясняет каждый шаг — от проверки флага до рекурсии по соседям.
      </p>
      <div className="game-bar">
        <div className="chips">
          <span className="chip">
            <Bomb size={16} /> {MINES - flags}
          </span>
          <span className="chip">
            <Timer size={16} /> {secs} с
          </span>
          <span className="chip state">
            {status === "new"
              ? "Первый клик всегда безопасен"
              : status === "won"
                ? "Победа!"
                : status === "lost"
                  ? "Подрыв"
                  : busy
                    ? "Выполнение…"
                    : "Игра идёт"}
          </span>
        </div>
        <div className="chips">
          <button
            className={"ctl" + (flagMode ? " on" : "")}
            onClick={() => setFlagMode((f) => !f)}
            aria-pressed={flagMode}
          >
            <Flag size={16} /> Флаг{flagMode ? ": вкл" : ""}
          </button>
          <button className="ctl" onClick={reset}>
            <RotateCw size={16} /> Новая игра
          </button>
        </div>
      </div>
      <div className="game-grid">
        <div className="board-wrap">
          <div className="mine-board" role="grid" aria-label="Поле сапёра">
            {grid.map((row, y) =>
              row.map((c, x) => {
                const i = idx(x, y);
                const showMine = c.mine && ended;
                const cls = [
                  "m-cell",
                  c.open || showMine ? "open" : "",
                  showMine ? "mine" + (boom === i ? " boom" : "") : "",
                  c.flag && !c.open ? "flag" : "",
                  hi.has(i) && !ended ? "hi" : "",
                  c.open && !c.mine && c.near ? "n" + c.near : "",
                ].join(" ");
                return (
                  <button
                    key={i}
                    className={cls}
                    style={
                      c.open && !c.mine && c.near
                        ? { color: NUM[c.near] }
                        : undefined
                    }
                    disabled={ended || busy}
                    aria-label={`Клетка ${x}, ${y}`}
                    onClick={() => click(x, y)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      toggleFlag(x, y);
                    }}
                  >
                    {c.flag && !c.open ? (
                      <Flag size="62%" />
                    ) : showMine ? (
                      <Bomb size="66%" />
                    ) : c.open && c.near ? (
                      c.near
                    ) : (
                      ""
                    )}
                  </button>
                );
              }),
            )}
          </div>
          {ended && (
            <div className="overlay">
              <div className="overlay-box">
                <h3>{status === "won" ? "🎉 Поле очищено!" : "💥 Подрыв!"}</h3>
                <p>
                  {status === "won"
                    ? `Все безопасные клетки открыты за ${secs} с. Рекурсия дошла до конца.`
                    : "Ты наступил на мину. Разбери журнал выполнения — там видно, где именно сработал gameOver()."}
                </p>
                <button className="primary" onClick={reset}>
                  Ещё раз <RotateCw size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
        <CodeTrace
          title="Код: функция reveal()"
          code={CODE}
          line={cur?.line ?? 0}
          text={narration}
          log={log}
          controls={
            <>
              <button
                className="ctl"
                disabled={!busy}
                onClick={() => {
                  setPlaying(false);
                  runStep();
                }}
              >
                <StepForward size={16} /> Шаг
              </button>
              <button
                className="ctl"
                disabled={!busy}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
                {playing ? "Пауза" : "Дальше"}
              </button>
              <button className="ctl" disabled={!busy} onClick={runAll}>
                <FastForward size={16} /> Всё
              </button>
              <button className="ctl" onClick={reset}>
                <RotateCw size={16} /> Заново
              </button>
            </>
          }
        />
      </div>
    </>
  );
}
