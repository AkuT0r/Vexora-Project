import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  RotateCw,
  StepForward,
  FastForward,
} from "lucide-react";
import { CodeTrace, type TraceLine } from "./CodeTrace";

type Outcome = {
  low: number;
  high: number;
  won: boolean;
  contradiction: boolean;
};

const CODE = [
  "// Бинарный поиск загаданного числа",
  "function search(low, high) {",
  "  while (low <= high) {",
  "    const mid = Math.floor((low + high) / 2);",
  "    if (secret === mid) return mid;",
  "    if (secret < mid) high = mid - 1;",
  "    else low = mid + 1;",
  "  }",
  "  return -1; // ответы противоречат друг другу",
  "}",
];

/** Учебная игра, в которой Векс находит задуманное игроком число делением диапазона пополам. */
export function GuessNumber({ go }: { go: (p: string) => void }) {
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(100);
  const [guess, setGuess] = useState(50);
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<"playing" | "won" | "inconsistent">(
    "playing",
  );
  const [queue, setQueue] = useState<TraceLine[]>([]);
  const [cursor, setCursor] = useState(0);
  const [pending, setPending] = useState<Outcome | null>(null);
  const [line, setLine] = useState(0);
  const [text, setText] = useState(
    "Загадай целое число от 1 до 100. Я буду делить диапазон пополам — не подсказывай ответ заранее!",
  );
  const [log, setLog] = useState<TraceLine[]>([]);
  const locked = pending !== null;

  function finish(outcome: Outcome) {
    setQueue([]);
    setCursor(0);
    setPending(null);
    if (outcome.won) {
      setStatus("won");
      return;
    }
    if (outcome.contradiction) {
      setStatus("inconsistent");
      return;
    }
    setLow(outcome.low);
    setHigh(outcome.high);
    setGuess(Math.floor((outcome.low + outcome.high) / 2));
  }

  function answer(kind: "lower" | "higher" | "found") {
    if (locked || status !== "playing") return;
    setAttempts((n) => n + 1);
    const steps: TraceLine[] = [
      {
        line: 3,
        text: `Проверяем цикл: ${low} <= ${high} → диапазон ещё есть.`,
      },
      {
        line: 4,
        text: `mid = floor((${low} + ${high}) / 2) = ${guess}.`,
      },
    ];
    let nextLow = low;
    let nextHigh = high;
    const won = kind === "found";
    if (won) {
      steps.push({
        line: 5,
        text: `secret === ${guess} → true, return ${guess}: нашли число!`,
      });
    } else if (kind === "lower") {
      nextHigh = guess - 1;
      steps.push(
        { line: 5, text: `secret === ${guess} → false, это не ответ.` },
        { line: 6, text: `secret < ${guess} → true, ищем в левой половине.` },
        { line: 7, text: `high = ${guess} - 1 → high = ${nextHigh}.` },
      );
    } else {
      nextLow = guess + 1;
      steps.push(
        { line: 5, text: `secret === ${guess} → false, это не ответ.` },
        { line: 6, text: `secret < ${guess} → false, значит число больше.` },
        { line: 8, text: `low = ${guess} + 1 → low = ${nextLow}.` },
      );
    }
    const contradiction = !won && nextLow > nextHigh;
    if (contradiction)
      steps.push(
        {
          line: 3,
          text: `while (${nextLow} <= ${nextHigh}) → false: подходящих чисел не осталось.`,
        },
        {
          line: 10,
          text: "return -1 → предыдущие ответы друг другу противоречат.",
        },
      );
    else if (!won)
      steps.push({
        line: 3,
        text: `Новый диапазон: ${nextLow}–${nextHigh}. На следующем шаге найдём его середину.`,
      });
    setQueue(steps);
    setCursor(0);
    setPending({ low: nextLow, high: nextHigh, won, contradiction });
  }

  function step() {
    if (!pending || cursor >= queue.length) return;
    const current = queue[cursor];
    setLine(current.line);
    setText(current.text);
    setLog((items) => [...items.slice(-89), current]);
    const next = cursor + 1;
    setCursor(next);
    if (next === queue.length) finish(pending);
  }

  function showAll() {
    if (!pending) return;
    const remaining = queue.slice(cursor);
    const last = remaining.at(-1);
    if (last) {
      setLine(last.line);
      setText(last.text);
      setLog((items) => [...items, ...remaining].slice(-90));
    }
    finish(pending);
  }

  function reset() {
    setLow(1);
    setHigh(100);
    setGuess(50);
    setAttempts(0);
    setStatus("playing");
    setQueue([]);
    setCursor(0);
    setPending(null);
    setLine(0);
    setText("Загадай целое число от 1 до 100. Я буду делить диапазон пополам — не подсказывай ответ заранее!");
    setLog([]);
  }

  return (
    <>
      <button className="back" onClick={() => go("games")}>
        <ArrowLeft size={18} /> Мини-игры
      </button>
      <h1>Угадай число</h1>
      <p>
        Загадай число от 1 до 100, а Векс найдёт его бинарным поиском. После
        каждого ответа смотри, как программа отбрасывает половину диапазона.
      </p>
      <div className="game-bar">
        <div className="chips">
          <span className="chip">Диапазон: {low}–{high}</span>
          <span className="chip">Попытка: {attempts + 1}</span>
          <span className="chip state">
            {status === "won"
              ? `Нашёл за ${attempts} ${attempts === 1 ? "шаг" : "шага"}!`
              : status === "inconsistent"
                ? "Ответы не сходятся"
                : locked
                  ? "Разбираем код…"
                  : "Жду подсказку"}
          </span>
        </div>
        <button className="ctl" onClick={reset}>
          <RotateCw size={16} /> Заново
        </button>
      </div>
      <div className="game-grid">
        <div className="board-wrap">
          <section className="guess-stage panel" aria-label="Игра Угадай число">
            <small>МОЯ СЕРЕДИНА ДИАПАЗОНА</small>
            <div className="guess-number" aria-live="polite">{guess}</div>
            <div className="guess-range" aria-label={`Диапазон от ${low} до ${high}`}>
              <span>{low}</span>
              <i />
              <span>{high}</span>
            </div>
            <p>
              {status === "won"
                ? `Угадал! Спасибо за подсказки — понадобилось ${attempts} ${attempts === 1 ? "сравнение" : "сравнения"}.`
                : status === "inconsistent"
                  ? "Такого числа в оставшемся диапазоне нет. Проверь подсказки и начни снова."
                  : locked
                    ? "Сначала пройди шаги кода справа, затем продолжим поиск."
                    : `Это ${guess}? Скажи, твоё число меньше или больше.`}
            </p>
            <div className="guess-answers">
              <button
                className="ctl"
                disabled={locked || status !== "playing"}
                onClick={() => answer("lower")}
              >
                <ArrowDown size={17} /> Меньше
              </button>
              <button
                className="ctl guess-found"
                disabled={locked || status !== "playing"}
                onClick={() => answer("found")}
              >
                <Check size={17} /> Угадал!
              </button>
              <button
                className="ctl"
                disabled={locked || status !== "playing"}
                onClick={() => answer("higher")}
              >
                <ArrowUp size={17} /> Больше
              </button>
            </div>
            {(status === "won" || status === "inconsistent") && (
              <button className="primary" onClick={reset}>
                Сыграть ещё <RotateCw size={17} />
              </button>
            )}
          </section>
        </div>
        <CodeTrace
          title="Код: бинарный поиск"
          code={CODE}
          line={line}
          text={text}
          log={log}
          controls={
            <>
              <button className="ctl" disabled={!locked} onClick={step}>
                <StepForward size={16} /> Шаг
              </button>
              <button className="ctl" disabled={!locked} onClick={showAll}>
                <FastForward size={16} /> Всё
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
