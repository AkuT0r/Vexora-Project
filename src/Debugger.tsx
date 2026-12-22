import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  FastForward,
  RotateCw,
  StepForward,
} from "lucide-react";
import { CodeTrace, type TraceLine } from "./CodeTrace";

const CASES = [
  {
    language: "JavaScript · Сумма чисел",
    title: "Счётчик, который забывает",
    task: "Сложи все числа в массиве. Программа должна вывести 6, но сейчас выводит 3.",
    expected: "6",
    actual: "3",
    bug: 4,
    fix: "total += value;",
    hint: "Ищи строку внутри цикла: на каждой итерации значение должно прибавляться к общей сумме, а не заменять её.",
    code: [
      "const values = [1, 2, 3];",
      "let total = 0;",
      "for (const value of values) {",
      "  total = value;",
      "}",
      "console.log(total);",
    ],
    trace: [
      { line: 1, text: "values = [1, 2, 3] → в массиве три числа." },
      { line: 2, text: "total = 0 → заводим переменную для суммы." },
      { line: 3, text: "Цикл: value = 1 → начинаем первую итерацию." },
      { line: 4, text: "total = value → total стал 1." },
      { line: 3, text: "Цикл: value = 2 → переходим ко второй итерации." },
      { line: 4, text: "total = value → прежняя сумма затёрта, теперь total = 2." },
      { line: 3, text: "Цикл: value = 3 → последняя итерация." },
      { line: 4, text: "total = value → снова замена, итоговое значение 3." },
      { line: 6, text: "console.log(total) → программа печатает 3 вместо 6." },
    ],
  },
  {
    language: "Python · Скидка",
    title: "Скидка стала наценкой",
    task: "Цена 120, скидка 20. Итог должен быть 100, но программа выводит 140.",
    expected: "100",
    actual: "140",
    bug: 3,
    fix: "final_price = price - discount",
    hint: "Проверь знак операции в формуле итоговой цены: скидка уменьшает цену.",
    code: [
      "price = 120",
      "discount = 20",
      "final_price = price + discount",
      "print(final_price)",
    ],
    trace: [
      { line: 1, text: "price = 120 → исходная цена сохранена." },
      { line: 2, text: "discount = 20 → скидка равна 20." },
      { line: 3, text: "price + discount → 120 + 20 = 140: здесь скидка превратилась в наценку." },
      { line: 4, text: "print(final_price) → выводим 140 вместо ожидаемых 100." },
    ],
  },
  {
    language: "JavaScript · Граница условия",
    title: "Восемнадцать — уже взрослый",
    task: "По условию совершеннолетие наступает в 18 лет. Для age = 18 программа ошибочно пишет «minor».",
    expected: '"adult"',
    actual: '"minor"',
    bug: 3,
    fix: "if (age >= 18) {",
    hint: "Сравнение должно включать саму границу 18. Какой знак означает «больше или равно»?",
    code: [
      "const age = 18;",
      'let status = "";',
      "if (age > 18) {",
      '  status = "adult";',
      "} else {",
      '  status = "minor";',
      "}",
      "console.log(status);",
    ],
    trace: [
      { line: 1, text: "age = 18 → проверяем возраст на границе условия." },
      { line: 3, text: "18 > 18 → false: строгое сравнение не включает число 18." },
      { line: 6, text: 'Выполняется else → status = "minor".' },
      { line: 8, text: 'console.log(status) → выводим "minor" вместо "adult".' },
    ],
  },
] satisfies {
  language: string;
  title: string;
  task: string;
  expected: string;
  actual: string;
  bug: number;
  fix: string;
  hint: string;
  code: string[];
  trace: TraceLine[];
}[];

/** Короткий кодовый детектив: сначала найди ошибочную строку, затем разбери выполнение. */
export function Debugger({ go }: { go: (p: string) => void }) {
  const [caseIndex, setCaseIndex] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [misses, setMisses] = useState(0);
  const [position, setPosition] = useState(0);
  const [line, setLine] = useState(0);
  const [text, setText] = useState(
    "Прочитай условие и нажми на строку, в которой прячется ошибка.",
  );
  const [log, setLog] = useState<TraceLine[]>([]);
  const current = CASES[caseIndex];
  const traced = solved && position === current.trace.length;

  function chooseLine(selected: number) {
    if (solved) return;
    setSelectedLine(selected);
    if (selected === current.bug) {
      setSolved(true);
      setText(
        `Нашёл! Строка ${selected} ломает результат. Теперь разберём, как программа дошла до ошибки.`,
      );
      return;
    }
    setMisses((n) => n + 1);
    setText(
      misses >= 1
        ? `Пока не она. Подсказка: ${current.hint}`
        : "Не совсем. Проверь, как эта строка влияет на ожидаемый результат, и попробуй ещё.",
    );
  }

  function step() {
    if (!solved || position >= current.trace.length) return;
    const next = current.trace[position];
    setLine(next.line);
    setText(next.text);
    setLog((items) => [...items.slice(-89), next]);
    setPosition((n) => n + 1);
  }

  function runAll() {
    if (!solved) return;
    const remaining = current.trace.slice(position);
    const last = remaining.at(-1);
    if (last) {
      setLine(last.line);
      setText(last.text);
      setLog((items) => [...items, ...remaining].slice(-90));
      setPosition(current.trace.length);
    }
  }

  function nextCase() {
    setCaseIndex((i) => (i + 1) % CASES.length);
    setSelectedLine(null);
    setSolved(false);
    setMisses(0);
    setPosition(0);
    setLine(0);
    setText("Прочитай условие и нажми на строку, в которой прячется ошибка.");
    setLog([]);
  }

  return (
    <>
      <button className="back" onClick={() => go("games")}>
        <ArrowLeft size={18} /> Мини-игры
      </button>
      <h1>Кодовый детектив</h1>
      <p>
        Найди баг по условию, а потом запусти программу по шагам. Здесь важно не
        угадать ответ, а понять, какая строка его меняет.
      </p>
      <div className="game-bar">
        <div className="chips">
          <span className="chip">Дело {caseIndex + 1} из {CASES.length}</span>
          <span className="chip">{current.language}</span>
          <span className="chip state">
            {solved ? (traced ? "Разбор завершён" : "Ошибка найдена") : "Ищем баг"}
          </span>
        </div>
        <button className="ctl" onClick={nextCase}>
          <RotateCw size={16} /> Новое дело
        </button>
      </div>
      <div className="game-grid">
        <div className="board-wrap">
          <section className="debug-case panel" aria-label="Условие задачи">
            <span className="debug-eyebrow">ДЕЛО {String(caseIndex + 1).padStart(2, "0")}</span>
            <h2>{current.title}</h2>
            <p>{current.task}</p>
            <div className="debug-output">
              <div>
                <small>Ожидаем</small>
                <b className="expected">{current.expected}</b>
              </div>
              <div>
                <small>Сейчас</small>
                <b className="actual">{current.actual}</b>
              </div>
            </div>
            <div
              className={"debug-feedback" + (solved ? " found" : selectedLine ? " retry" : "")}
              role="status"
            >
              {solved
                ? `Верно! Попробуй заменить строку ${current.bug} на: ${current.fix}`
                : selectedLine === null
                  ? "Нажми на строку кода справа, которая не соответствует условию."
                  : selectedLine === current.bug
                    ? "Строка найдена. Подсвети ход программы кнопками справа."
                    : misses > 1
                      ? `Не она. ${current.hint}`
                      : "Это не ошибка — попробуй ещё раз."}
            </div>
            {solved && (
              <div className="debug-progress" aria-live="polite">
                {traced
                  ? "Отлично! Ты проследил выполнение до результата."
                  : `Разобрано шагов: ${position} из ${current.trace.length}`}
              </div>
            )}
          </section>
        </div>
        <CodeTrace
          title="Найди ошибочную строку"
          code={current.code}
          line={line}
          text={text}
          log={log}
          selectedLine={selectedLine}
          onSelectLine={chooseLine}
          controls={
            <>
              <button className="ctl" disabled={!solved || traced} onClick={step}>
                <StepForward size={16} /> Шаг
              </button>
              <button className="ctl" disabled={!solved || traced} onClick={runAll}>
                <FastForward size={16} /> Всё
              </button>
              {traced && (
                <button className="ctl" onClick={nextCase}>
                  {caseIndex === CASES.length - 1 ? "Сначала" : "Следующее дело"}
                  <ArrowRight size={16} />
                </button>
              )}
            </>
          }
        />
      </div>
    </>
  );
}
