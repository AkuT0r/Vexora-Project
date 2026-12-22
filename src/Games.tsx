import { ArrowRight, Binary, Bomb, Bug, Footprints, Timer, Zap } from "lucide-react";
import { Debugger } from "./Debugger";
import { GuessNumber } from "./GuessNumber";
import { Mascot } from "./Mascot";
import { Minesweeper } from "./Minesweeper";
import { Snake } from "./Snake";

const NUM = [
  "",
  "#7fb3ff",
  "#5fe0a0",
  "#ff7b8a",
  "#9db4ff",
  "#ff9d6b",
  "#6fe3e3",
  "#e6e6f5",
  "#b9b9cf",
];

/** Маленькая картинка поля сапёра для карточки. */
function MinePreview() {
  const rows = [
    ["u", "u", "1", "0", "0"],
    ["u", "2", "0", "0", "f"],
    ["1", "0", "0", "2", "u"],
    ["0", "0", "2", "u", "u"],
  ];
  return (
    <svg viewBox="-4 -4 178 144" className="prev" aria-hidden="true">
      {rows.map((row, y) =>
        row.map((c, x) => {
          const px = x * 34,
            py = y * 34;
          return (
            <g key={`${x}-${y}`}>
              <rect
                x={px}
                y={py}
                width="30"
                height="30"
                rx="7"
                fill={c === "u" ? "#232544" : "#171a30"}
                stroke={c === "u" ? "#33365f" : "#242745"}
              />
              {c !== "u" && c !== "f" && c !== "0" && (
                <text
                  x={px + 15}
                  y={py + 21}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="Manrope, sans-serif"
                  fill={NUM[Number(c)]}
                >
                  {c}
                </text>
              )}
              {c === "f" && (
                <g fill="#ff7b8a">
                  <rect x={px + 10} y={py + 7} width="2.5" height="16" rx="1" />
                  <path d={`M${px + 12} ${py + 7} l8 4.5 -8 4.5 z`} />
                  <rect x={px + 7} y={py + 22} width="9" height="2.5" rx="1" />
                </g>
              )}
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** Маленькая картинка змейки для карточки. */
function SnakePreview() {
  const rows = ["hsss.", "....s", "....s", "f....", "....."];
  return (
    <svg viewBox="-4 -4 158 158" className="prev" aria-hidden="true">
      {rows.map((row, y) =>
        row.split("").map((c, x) => {
          const px = x * 30,
            py = y * 30;
          return (
            <g key={`${x}-${y}`}>
              <rect
                x={px}
                y={py}
                width="26"
                height="26"
                rx="7"
                fill="#1b1d38"
                stroke="#242745"
              />
              {c === "s" && (
                <rect
                  x={px + 2}
                  y={py + 2}
                  width="22"
                  height="22"
                  rx="6"
                  fill="#7c5cf6"
                />
              )}
              {c === "h" && (
                <rect
                  x={px + 2}
                  y={py + 2}
                  width="22"
                  height="22"
                  rx="6"
                  fill="#b79bff"
                />
              )}
              {c === "f" && (
                <text
                  x={px + 13}
                  y={py + 21}
                  textAnchor="middle"
                  fontSize="20"
                  fill="#ffd34e"
                >
                  ✦
                </text>
              )}
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** Страница «Мини-игры»: список игр или игра по маршруту games/<id>. */
export function Games({ page, go }: { page: string; go: (p: string) => void }) {
  if (page === "mine") return <Minesweeper go={go} />;
  if (page === "snake") return <Snake go={go} />;
  if (page === "guess") return <GuessNumber go={go} />;
  if (page === "debug") return <Debugger go={go} />;
  return (
    <>
      <h1>Мини-игры</h1>
      <p>
        Играй и смотри, как выполняется код: каждая игра подсвечивает строки
        прямо во время хода и объясняет, что сейчас происходит в программе.
      </p>
      <div className="pet-coach reveal shown">
        <Mascot className="coach" title="Векс, питомец VEXORA" />
        <div>
          <strong>Векс, гид по играм</strong>
          <p>
            В «Сапёре» разбираем рекурсию, в «Змейке» — игровой цикл, в
            игре «Угадай число» — бинарный поиск, а в «Кодовом детективе» ищем и
            исправляем баги. Код можно запускать по шагам.
          </p>
        </div>
      </div>
      <div className="cards">
        <button
          className="card reveal"
          style={{ transitionDelay: "0ms" }}
          onClick={() => go("games/mine")}
        >
          <div
            className="land game-land"
            style={{
              background:
                "radial-gradient(120% 130% at 20% 0%, #23244d 0%, #14162c 55%, #101226 100%)",
            }}
          >
            <MinePreview />
          </div>
          <div className="info">
            <h3>
              Сапёр <ArrowRight size={21} />
            </h3>
            <p>
              Клик запускает reveal(), и код подсвечивается строка за строкой:
              от проверки флага до рекурсии по восьми соседям.
            </p>
            <small>
              <Bomb size={16} /> 9×9, 10 мин <b>•</b> Разбор рекурсии
            </small>
          </div>
        </button>
        <button
          className="card reveal"
          style={{ transitionDelay: "70ms" }}
          onClick={() => go("games/snake")}
        >
          <div
            className="land game-land"
            style={{
              background:
                "radial-gradient(120% 130% at 80% 0%, #2a2150 0%, #14162c 55%, #101226 100%)",
            }}
          >
            <SnakePreview />
          </div>
          <div className="info">
            <h3>
              Змейка <ArrowRight size={21} />
            </h3>
            <p>
              Живой цикл tick(): следи, как голова считается первой, как
              работают проверки стен и тела и почему змейка растёт.
            </p>
            <small>
              <Footprints size={16} /> Стрелки и WASD <b>•</b> Игровой цикл
            </small>
          </div>
        </button>
        <button
          className="card reveal"
          style={{ transitionDelay: "140ms" }}
          onClick={() => go("games/guess")}
        >
          <div
            className="land game-land"
            style={{
              background:
                "radial-gradient(120% 130% at 50% 0%, #30214f 0%, #17162e 58%, #101226 100%)",
            }}
          >
            <div className="guess-preview" aria-hidden="true">
              <span>1</span>
              <i />
              <b>50</b>
              <i />
              <span>100</span>
            </div>
          </div>
          <div className="info">
            <h3>
              Угадай число <ArrowRight size={21} />
            </h3>
            <p>
              Загадай число, а Векс найдёт его бинарным поиском, каждый раз
              отбрасывая половину диапазона.
            </p>
            <small>
              <Binary size={16} /> От 1 до 100 <b>•</b> Бинарный поиск
            </small>
          </div>
        </button>
        <button
          className="card reveal"
          style={{ transitionDelay: "210ms" }}
          onClick={() => go("games/debug")}
        >
          <div
            className="land game-land"
            style={{
              background:
                "radial-gradient(120% 130% at 50% 0%, #352143 0%, #191629 58%, #101226 100%)",
            }}
          >
            <div className="detective-preview" aria-hidden="true">
              <span>01&nbsp; total = 0</span>
              <span>02&nbsp; for value in data:</span>
              <b><Bug size={18} /> total = value</b>
              <span>04&nbsp; print(total)</span>
            </div>
          </div>
          <div className="info">
            <h3>
              Кодовый детектив <ArrowRight size={21} />
            </h3>
            <p>
              Найди ошибочную строку, проверь свою версию и проследи, как баг
              меняет результат программы.
            </p>
            <small>
              <Bug size={16} /> 3 дела <b>•</b> Поиск и разбор ошибок
            </small>
          </div>
        </button>
      </div>
      <div className="pet-note reveal shown">
        <Timer size={18} />
        <Zap size={18} />
        <p>
          Совет: в «Сапёре» нажми «Шаг», чтобы выполнить одну строку кода, или
          «Всё», чтобы досмотреть ход целиком. Темп можно менять в любой
          момент.
        </p>
      </div>
    </>
  );
}
