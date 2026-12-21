import { useState } from "react";
import { ArrowRight, Check, Lightbulb, Sparkles } from "lucide-react";

export function dateKey(n = 0) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toDateString();
}

export function Week({ days }: { days: string[] }) {
  return (
    <section className="week panel">
      <h3>Последние 7 дней</h3>
      <div>
        {Array.from({ length: 7 }, (_, i) => {
          const day = dateKey(6 - i),
            hit = days.includes(day);
          return (
            <div
              key={day}
              className={hit ? "hit" : ""}
              title={new Date(day).toLocaleDateString("ru-RU")}
            >
              <span aria-label={hit ? "Есть решение" : "Нет решений"}>
                {hit ? <Check size={18} /> : "·"}
              </span>
              {i === 6
                ? "Сегодня"
                : new Date(day).toLocaleDateString("ru-RU", {
                    weekday: "short",
                  })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Daily({
  today,
  completed,
  complete,
  go,
}: {
  today: string;
  completed: boolean;
  complete: () => void;
  go: (p: string) => void;
}) {
  const [value, setValue] = useState(""),
    [wrong, setWrong] = useState(false),
    [hint, setHint] = useState(false);
  const d = new Date(today),
    n = Math.floor(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000,
    );
  const a = 2 + (n % 7),
    b = 3 + (Math.floor(n / 7) % 6),
    c = 1 + (Math.floor(n / 42) % 5);
  const [title, lang, code, result, tip, why] = (
    [
      [
        "Золотой запас",
        "Python",
        `coins = ${a}\nfor i in range(${b}):\n    coins += ${c}\nprint(coins)`,
        a + b * c,
        "range задаёт число повторений. Оператор += прибавляет значение справа.",
        `К ${a} монетам прибавляем ${c} ещё ${b} раз.`,
      ],
      [
        "Критический удар",
        "JavaScript",
        `let hit = ${b};\nlet bonus = ${a};\nconsole.log(hit * 2 + bonus);`,
        b * 2 + a,
        "Умножение выполняется до сложения.",
        `Удваиваем ${b}, затем прибавляем ${a}.`,
      ],
      [
        "Поровну на всех",
        "Python",
        `gems = ${a * b + c}\nplayers = ${b}\nprint(gems // players)`,
        Math.floor((a * b + c) / b),
        "Оператор // делит нацело и округляет вниз.",
        `Каждый получит равную долю. Остаток — ${(a * b + c) % b}.`,
      ],
      [
        "Секретный слот",
        "JavaScript",
        `const bag = [${a}, ${a + b}, ${a + b + c}];\nconsole.log(bag[1] - bag[0]);`,
        b,
        "Индексы массива начинаются с нуля.",
        `Из второго значения ${a + b} вычитаем первое, ${a}.`,
      ],
      [
        "Ключ от сундука",
        "Python",
        `keys = ${a + b}\nif keys >= ${b}:\n    keys -= ${c}\nprint(keys)`,
        a + b - c,
        "Если условие верно, выполняется вычитание.",
        `${a + b} больше или равно ${b}, поэтому вычитаем ${c}.`,
      ],
      [
        "Энергия портала",
        "JavaScript",
        `let mana = ${c};\nfor (let i = 0; i < ${a}; i++) {\n  mana += ${b};\n}\nconsole.log(mana);`,
        c + a * b,
        "Счётчик i начинается с нуля и растёт до границы, не включая её.",
        `К ${c} прибавляем ${b} ровно ${a} раз.`,
      ],
      [
        "Шифр гильдии",
        "Python",
        `word = "XP" * ${b}\nprint(len(word) + ${a})`,
        2 * b + a,
        "Строка повторяется, а len считает символы.",
        `В каждом повторении два символа. К длине ${2 * b} прибавляем ${a}.`,
      ],
      [
        "Зелье силы",
        "JavaScript",
        `function boost(x) {\n  return x + ${a};\n}\nconsole.log(boost(boost(${b})));`,
        b + 2 * a,
        "Сначала вычисли внутренний вызов boost.",
        `Первый вызов даёт ${a + b}. Второй прибавляет ещё ${a}.`,
      ],
    ] as const
  )[n % 8];
  return (
    <div className="lesson daily">
      <div className="scene quest">
        <small>
          <Sparkles size={18} /> Задание дня · {lang}
        </small>
        <h1>{title}</h1>
        <p>{completed ? "Награда получена" : "Награда: +50 XP"}</p>
      </div>
      <h3>Какое число выведет программа?</h3>
      <pre>{code}</pre>
      {completed ? (
        <div className="success panel" role="status">
          <h3>
            Верно! Ответ: {result} <Check />
          </h3>
          <p>{why} Новое задание откроется завтра.</p>
          <button className="primary" onClick={() => go("awards")}>
            Мой прогресс <ArrowRight />
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (/^\d+$/.test(value.trim()) && Number(value) === result)
              complete();
            else setWrong(true);
          }}
        >
          <div className="entry">
            <input
              autoComplete="off"
              inputMode="numeric"
              required
              placeholder="Введи число"
              aria-label="Твой ответ"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setWrong(false);
              }}
            />
            <button className="primary">
              Проверить <ArrowRight size={18} />
            </button>
          </div>
          {wrong && (
            <p role="alert">Пока не сходится. Попробуй пройти код по шагам.</p>
          )}
          <button
            type="button"
            className="back"
            aria-expanded={hint}
            onClick={() => setHint(!hint)}
          >
            <Lightbulb size={18} />
            {hint ? "Скрыть подсказку" : "Подсказка"}
          </button>
          {hint && <p>{tip}</p>}
        </form>
      )}
    </div>
  );
}
