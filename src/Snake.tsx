import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  RotateCw,
  Zap,
} from "lucide-react";
import { CodeTrace, type TraceLine } from "./CodeTrace";

const N = 15;
type P = { x: number; y: number };
type SnakeState = {
  snake: P[];
  dir: P;
  nextDir: P;
  food: P;
  score: number;
};
type Step = {
  line: number;
  text: string;
  hi?: number[];
  dead?: boolean;
  apply?: (s: SnakeState) => void;
};

/** Код реального игрового цикла: каждая фаза тика подсвечивается отдельно. */
const CODE = [
  "// Один шаг змейки — вызывается каждый тик",
  "function tick() {",
  "  const head = snake[0];",
  "  const next = { x: head.x + dx, y: head.y + dy };",
  "  if (walls(next)) return gameOver();",
  "  if (snake.includes(next)) return gameOver();",
  "  snake.unshift(next);",
  "  if (next.x === food.x && next.y === food.y) {",
  "    score += 10;",
  "    placeFood();",
  "  } else snake.pop();",
  "}",
];

const KEYS: Record<string, P> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  a: { x: -1, y: 0 },
  s: { x: 0, y: 1 },
  d: { x: 1, y: 0 },
  ц: { x: 0, y: -1 },
  ф: { x: -1, y: 0 },
  ы: { x: 0, y: 1 },
  в: { x: 1, y: 0 },
};

const cell = (p: P) => p.y * N + p.x;
const inside = (p: P) => p.x >= 0 && p.y >= 0 && p.x < N && p.y < N;
const fresh = (): SnakeState => ({
  snake: [
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ],
  dir: { x: 1, y: 0 },
  nextDir: { x: 1, y: 0 },
  food: { x: 11, y: 7 },
  score: 0,
});
function randFood(snake: P[]): P {
  const free: P[] = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      if (!snake.some((p) => p.x === x && p.y === y)) free.push({ x, y });
  return free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 };
}

export function Snake({ go }: { go: (p: string) => void }) {
  const state = useRef<SnakeState>(fresh());
  const pending = useRef<Step[] | null>(null);
  const applied = useRef(false);
  const [, bump] = useState(0);
  const [status, setStatus] = useState<"idle" | "run" | "paused" | "over">(
    "idle",
  );
  const [line, setLine] = useState(0);
  const [text, setText] = useState(
    "Нажми «Старт» или стрелку — и смотри, как выполняется tick().",
  );
  const [hi, setHi] = useState<number[]>([]);
  const [log, setLog] = useState<TraceLine[]>([]);
  const [reason, setReason] = useState("");
  const [fast, setFast] = useState(false);
  const ended = status === "over";

  /** Собирает шаги одного тика: от чтения головы до сдвига хвоста. */
  function buildTick(): Step[] {
    const s = state.current;
    const nd = s.nextDir;
    if (!(nd.x === -s.dir.x && nd.y === -s.dir.y)) s.dir = nd;
    const head = s.snake[0];
    const next = { x: head.x + s.dir.x, y: head.y + s.dir.y };
    const steps: Step[] = [
      {
        line: 3,
        text: `head = snake[0] → (${head.x}, ${head.y})`,
        hi: [cell(head)],
      },
      {
        line: 4,
        text: `next = (${next.x}, ${next.y}) — куда вырастет голова`,
        hi: inside(next) ? [cell(next)] : [],
      },
    ];
    if (!inside(next)) {
      steps.push({
        line: 5,
        text: `walls(next) === true → gameOver(): столкновение со стеной`,
        dead: true,
      });
      return steps;
    }
    steps.push({ line: 5, text: `walls(next) === false → до стены далеко` });
    const eats = next.x === s.food.x && next.y === s.food.y;
    const body = eats ? s.snake : s.snake.slice(0, -1);
    if (body.some((p) => p.x === next.x && p.y === next.y)) {
      steps.push({
        line: 6,
        text: `snake.includes(next) === true → gameOver(): змейка укусила себя`,
        hi: [cell(next)],
        dead: true,
      });
      return steps;
    }
    steps.push({ line: 6, text: `snake.includes(next) === false → путь свободен` });
    steps.push({
      line: 7,
      text: `snake.unshift(next) → голова в (${next.x}, ${next.y})`,
      hi: [cell(next)],
      apply: (st) => {
        st.snake.unshift(next);
      },
    });
    if (eats) {
      steps.push({ line: 8, text: `next === food → да, это еда!` });
      steps.push({
        line: 9,
        text: `score += 10 → ${s.score + 10}`,
        apply: (st) => {
          st.score += 10;
        },
      });
      steps.push({
        line: 10,
        text: `placeFood() → новая искра на поле`,
        apply: (st) => {
          st.food = randFood(st.snake);
        },
      });
    } else {
      steps.push({ line: 8, text: `next !== food → хвост отстаёт` });
      steps.push({
        line: 11,
        text: `snake.pop() → длина не меняется`,
        apply: (st) => {
          st.snake.pop();
        },
      });
    }
    return steps;
  }

  // Игровой цикл: тик разбивается на подшаги, каждый подшаг = строка кода.
  useEffect(() => {
    if (status !== "run") return;
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((r) => window.setTimeout(r, ms));
    const per = fast ? 55 : 100;
    const rest = fast ? 70 : 150;
    applied.current = false;
    (async () => {
      while (!cancelled) {
        const steps = buildTick();
        pending.current = steps;
        for (let i = 0; i < steps.length; i++) {
          const st = steps[i];
          pending.current = steps.slice(i + 1);
          await wait(per);
          if (cancelled) return;
          if (st.apply) {
            st.apply(state.current);
            applied.current = true;
          }
          setLine(st.line);
          setText(st.text);
          setHi(st.hi ?? []);
          setLog((l) => [...l.slice(-90), { line: st.line, text: st.text }]);
          bump((v) => v + 1);
          if (st.dead) {
            setReason(st.text);
            setStatus("over");
            return;
          }
        }
        pending.current = null;
        if (cancelled) return;
        await wait(rest);
      }
    })();
    return () => {
      cancelled = true;
      // Дотягиваем незавершённый тик, чтобы состояние оставалось согласованным.
      const rest2 = pending.current;
      pending.current = null;
      if (!applied.current || !rest2 || rest2.length === 0) return;
      for (const st of rest2) {
        st.apply?.(state.current);
        if (st.dead) {
          setReason(st.text);
          setStatus("over");
        }
      }
      bump((v) => v + 1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, fast]);

  function start() {
    state.current = fresh();
    pending.current = null;
    setLog([]);
    setLine(0);
    setReason("");
    setHi([]);
    setText("tick() запущен: стрелки или WASD меняют направление.");
    bump((v) => v + 1);
    setStatus("run");
  }
  function reset() {
    state.current = fresh();
    pending.current = null;
    setLog([]);
    setLine(0);
    setReason("");
    setHi([]);
    setText("Нажми «Старт» или стрелку — и смотри, как выполняется tick().");
    bump((v) => v + 1);
    setStatus("idle");
  }
  function turn(nd: P) {
    const s = state.current;
    if (nd.x === -s.dir.x && nd.y === -s.dir.y) return;
    s.nextDir = nd;
    if (status === "idle") start();
  }
  function toggle() {
    if (status === "idle" || status === "paused") setStatus("run");
    else if (status === "run") setStatus("paused");
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const nd = KEYS[k];
      if (nd) {
        e.preventDefault();
        turn(nd);
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        if (status === "over") start();
        else toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const s = state.current;
  const snakeSet = new Set(s.snake.map(cell));
  const headI = cell(s.snake[0]);
  const hiSet = new Set(hi);

  return (
    <>
      <button className="back" onClick={() => go("games")}>
        <ArrowLeft size={18} /> Мини-игры
      </button>
      <h1>Змейка</h1>
      <p>
        Каждый тик вызывает функцию <b>tick()</b>. Панель показывает, какая
        строка выполняется прямо сейчас: где считается голова, где проверяются
        стены и тело, и почему змейка растёт только когда ест искру.
      </p>
      <div className="game-bar">
        <div className="chips">
          <span className="chip">Очки: {s.score}</span>
          <span className="chip">Длина: {s.snake.length}</span>
          <span className="chip state">
            {status === "idle"
              ? "Готов к старту"
              : status === "over"
                ? "Игра окончена"
                : status === "paused"
                  ? "Пауза"
                  : fast
                    ? "Тик ×2"
                    : "Игра идёт"}
          </span>
        </div>
        <div className="chips">
          <button
            className={"ctl" + (fast ? " on" : "")}
            onClick={() => setFast((f) => !f)}
            aria-pressed={fast}
          >
            <Zap size={16} /> {fast ? "Быстро" : "Обычно"}
          </button>
          <button
            className="ctl"
            onClick={() => (ended ? start() : toggle())}
          >
            {status === "run" ? <Pause size={16} /> : <Play size={16} />}
            {status === "run"
              ? "Пауза"
              : status === "paused"
                ? "Продолжить"
                : ended
                  ? "Ещё раз"
                  : "Старт"}
          </button>
          <button className="ctl" onClick={reset}>
            <RotateCw size={16} /> Сброс
          </button>
        </div>
      </div>
      <div className="game-grid">
        <div className="board-wrap">
          <div className="snake-board" role="grid" aria-label="Поле змейки">
            {Array.from({ length: N * N }, (_, i) => {
              const isFood =
                s.food.y === Math.floor(i / N) && s.food.x === i % N;
              return (
                <div
                  key={i}
                  className={[
                    "s-cell",
                    snakeSet.has(i) ? (i === headI ? "s-head" : "s-body") : "",
                    isFood ? "s-food" : "",
                    hiSet.has(i) && !ended ? "hi" : "",
                  ].join(" ")}
                >
                  {isFood ? "✦" : ""}
                </div>
              );
            })}
          </div>
          <div className="dpad" aria-label="Управление">
            <span />
            <button
              aria-label="Вверх"
              onClick={() => turn({ x: 0, y: -1 })}
              disabled={ended}
            >
              <ChevronUp size={20} />
            </button>
            <span />
            <button
              aria-label="Влево"
              onClick={() => turn({ x: -1, y: 0 })}
              disabled={ended}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Вниз"
              onClick={() => turn({ x: 0, y: 1 })}
              disabled={ended}
            >
              <ChevronDown size={20} />
            </button>
            <button
              aria-label="Вправо"
              onClick={() => turn({ x: 1, y: 0 })}
              disabled={ended}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          {ended && (
            <div className="overlay">
              <div className="overlay-box">
                <h3>💥 Игра окончена</h3>
                <p>{reason}</p>
                <button className="primary" onClick={start}>
                  Ещё раз <RotateCw size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
        <CodeTrace
          title="Код: игровой цикл tick()"
          code={CODE}
          line={line}
          text={text}
          log={log}
          controls={
            <>
              <button
                className="ctl"
                onClick={() => (ended ? start() : toggle())}
              >
                {status === "run" ? <Pause size={16} /> : <Play size={16} />}
                {status === "run"
                  ? "Пауза"
                  : status === "paused"
                    ? "Продолжить"
                    : ended
                      ? "Заново"
                      : "Старт"}
              </button>
              <button
                className={"ctl" + (fast ? " on" : "")}
                onClick={() => setFast((f) => !f)}
              >
                <Zap size={16} /> {fast ? "×2" : "×1"}
              </button>
              <button className="ctl" onClick={reset}>
                <RotateCw size={16} /> Сброс
              </button>
            </>
          }
        />
      </div>
    </>
  );
}
