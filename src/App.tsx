import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  BookOpen,
  Play,
  Check,
  Menu,
  X,
  CodeXml,
  Trophy,
  GraduationCap,
  ChevronRight,
  Database,
  Swords,
  Gamepad2,
  Search,
} from "lucide-react";
import { FaPython, FaHtml5 } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { Daily, Week, dateKey as day, type DailyChallenge } from "./Daily";
import { courses, lessonCount } from "./courses";
import { Games } from "./Games";
import { Logo } from "./Logo";
import { createDailyTasks } from "./dailyCoding";
import { DocumentationHub, DocumentationLinks } from "./Documentation";
import { explainCodeLine } from "./utils/explainCode";

const links = ["Главная", "Курсы", "Практика", "Игры", "Достижения"];
const paths = ["home", "courses", "practice", "games", "awards"];
const logos = [FaPython, SiJavascript, FaHtml5, Database];
const tips = [
  [
    "Выбери курс",
    "Начни с Python для работы с данными или с HTML и CSS для создания сайтов. Для каждого курса достаточно браузера.",
  ],
  [
    "Изучай темы",
    "Изучай понятие, разбирай пример кода и пояснение. Уроки оформлены как короткая техническая документация.",
  ],
  [
    "Получай награды",
    "Отметь изученный урок и получи 25 XP. За полный набор из 2–4 заданий дня дают 125 XP; новая попытка доступна раз в 24 часа.",
  ],
];
const icons = [GraduationCap, CodeXml, Trophy];
function Pixel({ type = "alien" }: { type?: string }) {
  const grid: Record<string, string[]> = {
    alien: [
      "00100000100",
      "00010001000",
      "00111111100",
      "01111111110",
      "11101110111",
      "11111111111",
      "10111111101",
      "10100000101",
      "00011011000",
    ],
    spark: [
      "0001000",
      "0001000",
      "0011100",
      "1111111",
      "0011100",
      "0001000",
      "0001000",
    ],
    fire: [
      "00001000",
      "00001100",
      "00101100",
      "01111110",
      "01121111",
      "11122111",
      "11222211",
      "01222210",
      "00111100",
    ],
    bolt: [
      "0000111",
      "0001110",
      "0011100",
      "0111111",
      "1111110",
      "0001100",
      "0011000",
      "0110000",
      "0100000",
    ],
    book: [
      "01110001110",
      "12221112221",
      "12222122221",
      "12122122121",
      "12222122221",
      "12122122121",
      "12222122221",
      "11122122111",
      "00011111000",
    ],
  };
  const g = grid[type];
  return (
    <svg
      aria-hidden="true"
      className={"pixel " + type}
      viewBox={`0 0 ${g[0].length} ${g.length}`}
      shapeRendering="crispEdges"
    >
      {g.map((row, y) =>
        row
          .split("")
          .map(
            (p, x) =>
              p !== "0" && (
                <rect
                  key={x}
                  x={x}
                  y={y}
                  width="1"
                  height="1"
                  fill={
                    p === "2"
                      ? type === "fire"
                        ? "#ffda56"
                        : "#7051d9"
                      : "currentColor"
                  }
                />
              ),
          ),
      )}
    </svg>
  );
}
const route = () => location.hash.slice(1) || "home";
function App() {
  const [page, setPage] = useState(route),
    [menu, setMenu] = useState(""),
    [practiceQuery, setPracticeQuery] = useState("");
  const [progress, save] = useState<{
    done: string[];
    days: string[];
    quests?: string[];
    dailyTaskRewards?: number[];
    dailyChallenge?: DailyChallenge;
  }>(() => {
    const saved = JSON.parse(
      localStorage.getItem("vexora-v1") || '{"done":[],"days":[]}',
    ) as {
      done: string[];
      days: string[];
      quests?: string[];
      dailyTaskRewards?: number[];
      dailyChallenge?: DailyChallenge;
    };
    const previousChallenge = saved.dailyChallenge as
      | (DailyChallenge & { lessonIndex?: number })
      | undefined;
    if (previousChallenge && !Array.isArray(previousChallenge.tasks)) {
      const shouldForfeit = previousChallenge.status === "active";
      saved.dailyChallenge = {
        ...previousChallenge,
        tasks: [],
        taskIndex: 0,
        status: shouldForfeit ? "revealed" : previousChallenge.status,
        finishedAt: shouldForfeit
          ? Date.now()
          : previousChallenge.finishedAt ?? Date.now(),
      };
    }
    return saved;
  });
  const {
    done,
    days,
    quests = [],
    dailyTaskRewards = [],
    dailyChallenge,
  } = progress,
    xp = done.length * 25 + quests.length * 50 + dailyTaskRewards.length * 125;
  const [today, setToday] = useState(() => day());
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => {
      setToday(day());
      setNow(Date.now());
    };
    const t = setInterval(tick, 15000);
    window.addEventListener("focus", tick);
    return () => {
      clearInterval(t);
      window.removeEventListener("focus", tick);
    };
  }, []);
  const dailyCooldownUntil = (dailyChallenge?.finishedAt || 0) + 24 * 60 * 60 * 1000;
  const dailyLocked =
    dailyChallenge?.status === "active" ||
    (!!dailyChallenge?.finishedAt && now < dailyCooldownUntil);
  const cleared = dailyChallenge?.status === "completed" && dailyLocked;
  const revealedWithoutReward = dailyChallenge?.status === "revealed" && dailyLocked;
  function persist(next: typeof progress) {
    save(next);
    localStorage.setItem("vexora-v1", JSON.stringify(next));
  }
  function record(lesson: string) {
    if (today !== day()) {
      setToday(day());
      return;
    }
    persist({
      ...progress,
      done: Array.from(new Set([...done, lesson])),
      days: Array.from(new Set([...days, today])),
    });
  }
  function issueDailyTask(courseIndex: number) {
    const current = progress.dailyChallenge;
    const now = Date.now();
    if (
      current?.status === "active" ||
      (current?.finishedAt && now < current.finishedAt + 24 * 60 * 60 * 1000)
    ) return;
    const selectedCourse = courses[courseIndex];
    if (!selectedCourse) return;
    persist({
      ...progress,
      dailyChallenge: {
        courseIndex,
        tasks: createDailyTasks(courseIndex),
        taskIndex: 0,
        issuedAt: now,
        status: "active",
      },
    });
  }
  function finishDailyTask(status: "completed" | "revealed") {
    const current = progress.dailyChallenge;
    if (!current || current.status !== "active") return;
    const now = Date.now();
    persist({
      ...progress,
      dailyChallenge: { ...current, status, finishedAt: now },
      ...(status === "completed"
        ? {
            dailyTaskRewards: [...dailyTaskRewards, now],
            days: Array.from(new Set([...days, day()])),
          }
        : {}),
    });
  }
  function completeDailyTaskStep() {
    const current = progress.dailyChallenge;
    if (!current || current.status !== "active" || !current.tasks.length) return;
    if (current.taskIndex + 1 < current.tasks.length) {
      persist({
        ...progress,
        dailyChallenge: { ...current, taskIndex: current.taskIndex + 1 },
      });
    } else {
      finishDailyTask("completed");
    }
  }
  let streak = 0;
  const start = days.includes(day()) ? 0 : 1;
  while (days.includes(day(streak + start))) streak++;
  useEffect(() => {
    function change() {
      setMenu("");
      setPage(route());
      window.scrollTo(0, 0);
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu("");
    }
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [page]);
  const go = (p: string) => {
    setMenu("");
    if (route() === p) window.scrollTo({ top: 0, behavior: "smooth" });
    else location.hash = p;
  };
  const [section, c, l] = page.split("/"),
    ci = Number(c),
    li = Number(l),
    course = courses[ci],
    task = course?.lessons[li];
  const id = `lesson/${ci}/${li}`;
  const score = (i: number) =>
    courses[i].lessons.filter((_, k) => done.includes(`lesson/${i}/${k}`))
      .length;
  const first = (i: number) => {
    const next = courses[i].lessons.findIndex(
      (_, k) => !done.includes(`lesson/${i}/${k}`),
    );
    return next < 0 ? 0 : next;
  };
  const art = courses.map(
    (_, i) => ["python", "javascript", "html", "sql", "quest", "summit"][i % 6],
  );
  const last = Number(done.at(-1)?.split("/")[1]);
  const resume =
    courses[last] && score(last) < courses[last].lessons.length
      ? last
      : courses.findIndex((_, i) => score(i) < courses[i].lessons.length);
  const continuing = done.length > 0 && resume >= 0;
  const questBanner = (
    <div className="scene quest reveal">
      <small>
        <Pixel type="bolt" />
        {cleared
          ? "Награда получена"
          : revealedWithoutReward
            ? "Решение открыто · без награды"
            : "+125 XP"}
      </small>
      <h2>Задание дня</h2>
      <p>
        {cleared
          ? "Верное решение! Новое задание будет доступно через 24 часа."
          : revealedWithoutReward
            ? "Решение просмотрено. Следующее задание откроется через 24 часа."
            : "Выбери язык и получи случайную задачу. За решение — в 5 раз больше опыта, чем за урок."}
      </p>
      <button className="primary" onClick={() => go("daily")}>
        {cleared || revealedWithoutReward
          ? "Посмотреть статус"
          : dailyChallenge?.status === "active"
            ? "Продолжить задачу"
            : "Выбрать язык"}
        <ArrowRight size={18} />
      </button>
    </div>
  );
  const query = practiceQuery.trim().toLocaleLowerCase("ru");
  const practiceCourses = courses
    .map((item, index) => ({
      item,
      index,
      lessons: item.lessons
        .map((lesson, lessonIndex) => ({ lesson, lessonIndex }))
        .filter(({ lesson }) =>
          `${item.name} ${lesson[0]} ${lesson[1]}`
            .toLocaleLowerCase("ru")
            .includes(query),
        ),
    }))
    .filter(({ lessons }) => lessons.length > 0);
  const nav = links.map((link, i) => (
    <button
      key={link}
      className={
        page === paths[i] ||
        (i === 1 && course) ||
        (i === 2 && page === "daily") ||
        (i === 3 && section === "games")
          ? "active"
          : ""
      }
      onClick={() => go(paths[i])}
    >
      {link}
    </button>
  ));
  const brand = (
    <button className="brand" onClick={() => go("home")}>
      <Logo />
    </button>
  );
  const catalog = (all = false) => (
    <div className="cards">
      {courses.slice(0, all ? courses.length : 3).map((x, i) => {
        const Logo = logos[i];
        return (
          <button
            key={x.name}
            className={`card reveal world${i}`}
            style={{ transitionDelay: `${(i % 3) * 70}ms` }}
            onClick={() => go("course/" + i)}
          >
            <div
              className="land"
              style={{ backgroundImage: `url(./${art[i]}.jpg)` }}
            >
              <span className="language">
                {Logo ? (
                  <Logo />
                ) : (
                  <b className="course-mark">{x.name.slice(0, 2).toUpperCase()}</b>
                )}
              </span>
            </div>
            <div className="info">
              <h3>
                {x.name}
                <ArrowRight size={21} />
              </h3>
              <p>{x.desc}</p>
              <small>
                <BookOpen size={16} />{" "}
                {score(i)
                  ? `Пройдено: ${score(i)} из ${x.lessons.length}`
                  : `${x.lessons.length} уроков`} <b>•</b>{" "}
                От основ до практики
              </small>
            </div>
          </button>
        );
      })}
    </div>
  );
  const steps = (
    <div className="steps">
      {tips.map(([t, d], i) => {
        const I = icons[i];
        return (
          <article className="panel" key={i}>
            <I />
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        );
      })}
    </div>
  );
  const back = (p: string, t: string) => (
    <button className="back" onClick={() => go(p)}>
      <ArrowLeft size={18} />
      {t}
    </button>
  );
  const dailySetCount = quests.length + dailyTaskRewards.length;
  const awards = [
    ["Первый шаг", "Реши первую задачу", xp > 0],
    ["Знаток", "Набери 100 XP", xp >= 100],
    [
      "Выпускник",
      "Заверши один курс",
      courses.some((_, i) => score(i) === courses[i].lessons.length),
    ],
    [
      "В ритме",
      "Занимайся 3 дня подряд",
      days.some((d) => {
        const date = new Date(d);
        return [1, 2].every(() => {
          date.setDate(date.getDate() - 1);
          return days.includes(date.toDateString());
        });
      }),
    ],
    [
      "Исследователь",
      `Попробуй все ${courses.length} направлений`,
      courses.every((_, i) => score(i) > 0),
    ],
    ["Мастер кода", `Реши все ${lessonCount} уроков`, done.length >= lessonCount],
    [
      "Охотник за сокровищами",
      "Выполни задание дня",
      quests.length + dailyTaskRewards.length > 0,
    ],
    [
      "Неделя открытий",
      "Реши 7 заданий дня",
      dailySetCount >= 7,
    ],
    ...courses.map((item, index) => [
      `${item.name}: мастер`,
      `Полностью изучи курс «${item.name}» — ${item.lessons.length} уроков`,
      score(index) === item.lessons.length,
    ]),
    ...[
      [3, "Первые серии", "Выполни 3 задания дня"],
      [10, "Постоянная практика", "Выполни 10 заданий дня"],
      [30, "Марафон кода", "Выполни 30 заданий дня"],
      [50, "Неутомимый практик", "Выполни 50 заданий дня"],
      [100, "Легенда ежедневного кода", "Выполни 100 заданий дня"],
    ].map(([count, title, description]) => [
      title,
      description,
      dailySetCount >= Number(count),
    ]),
  ];
  return (
    <>
      <header>
        <div className="wrap bar">
          {brand}
          <nav>{nav}</nav>
          <div className="stats">
            <button title="Серия занятий в днях" onClick={() => go("awards")}>
              <Pixel type="fire" />
              {streak}
            </button>
            <button title="Очки опыта" onClick={() => go("awards")}>
              <Pixel type="bolt" />
              {xp} XP
            </button>
            <button
              className="profile"
              aria-label="Профиль"
              onClick={() => setMenu(menu ? "" : "profile")}
            >
              <i className="avatar" />
              <ChevronDown size={16} />
            </button>
            <button
              className="mobile"
              aria-label="Меню"
              onClick={() => setMenu(menu ? "" : "nav")}
            >
              <Menu />
            </button>
          </div>
          {menu && menu !== "help" && (
            <>
              <div className="cover" onClick={() => setMenu("")} />
              <div className="dropdown panel">
                {menu === "nav" ? (
                  nav
                ) : (
                  <>
                    <strong>Мой прогресс · {xp} XP</strong>
                    <p>Пройдено уроков: {done.length} из {lessonCount}</p>
                    <button onClick={() => go("courses")}>
                      Мои курсы <ChevronRight />
                    </button>
                    <button onClick={() => go("awards")}>
                      Достижения <Trophy />
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </header>
      <main key={page}>
        {section === "home" ? (
          <>
            <section className="hero">
              <div className="sky">
                {Array.from({ length: 19 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      left: 40 + ((i * 17) % 59) + "%",
                      top: 6 + ((i * 47) % 77) + "%",
                      animationDelay: -i * 0.63 + "s",
                    }}
                  />
                ))}
              </div>
              <div className="wrap intro">
                <button className="dailyLink" onClick={() => go("daily")}>
                  <svg
                    viewBox="0 0 16 14"
                    width="21"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                  >
                    <path fill="#ffbb48" d="M2 1h12v2h2v10H0V3h2z" />
                    <path fill="#a34e31" d="M3 3h10v8H3z" />
                    <path fill="#ff8345" d="M4 3h8v2H4z" />
                    <path fill="#552549" d="M0 6h16v2H0z" />
                    <path fill="#ffe88c" d="M6 5h4v5H6zM2 1h12v1H2z" />
                  </svg>{" "}
                  Задание дня <span>{cleared ? "Выполнено" : revealedWithoutReward ? "Без награды" : dailyChallenge?.status === "active" ? "Продолжить" : "+125 XP"}</span>
                  <ChevronRight size={16} />
                </button>
                <h1>
                  Изучай код
                  <br />
                  <span>
                    играючи
                    <Pixel type="spark" />
                    <Pixel type="spark" />
                  </span>
                </h1>
                <p>
                  Осваивай программирование с нуля. Решай задачи,
                  <br className="wide" /> получай опыт и открывай достижения.
                </p>
                <div className="actions">
                  <button
                    className="primary"
                    onClick={() =>
                      go(
                        continuing
                          ? `lesson/${resume}/${first(resume)}`
                          : "courses",
                      )
                    }
                  >
                    {continuing ? "Продолжить обучение" : "Начать обучение"}{" "}
                    <ArrowRight size={21} />
                  </button>
                  <button className="secondary" onClick={() => setMenu("help")}>
                    <Play size={17} fill="currentColor" /> Как это работает
                  </button>
                </div>
              </div>
            </section>
            <section className="wrap block">
              <div className="heading">
                <div className="heading-title">
                  <h2>
                    <Pixel type="book" />
                    Популярные курсы
                  </h2>
                  <small className="catalog-count">
                    {courses.length} направлений · {lessonCount} уроков
                  </small>
                </div>
                <button onClick={() => go("courses")}>
                  Все курсы <ArrowRight size={18} />
                </button>
              </div>
              {catalog()}
            </section>
            <section className="wrap block">
              <div className="scene games-scene reveal">
                <small>
                  <Gamepad2 size={17} /> Мини-игры
                </small>
                <h2>Смотри, как выполняется код</h2>
                <p>
                  В четырёх мини-играх ты исследуешь алгоритмы, шаг за шагом
                  запускаешь код, находишь баги и понимаешь, как программа
                  приходит к результату.
                </p>
                <button className="primary" onClick={() => go("games")}>
                  Играть <ArrowRight size={20} />
                </button>
              </div>
            </section>
            <section className="wrap block">{questBanner}</section>
            <section className="wrap block reveal">
              <h2>Как устроено обучение</h2>
              {steps}
            </section>
            <section className="wrap block faq reveal">
              <h2>Частые вопросы</h2>
              {[
                [
                  "Нужен ли опыт в программировании?",
                  "Нет. Каждый курс начинается с основ. Урок — это короткая документационная статья с понятием, примером кода и подробным разбором."
                ],
                [
                  "Сколько стоит обучение?",
                  "Все направления и практика бесплатны. Регистрация не нужна.",
                ],
                [
                  "Где сохраняется мой прогресс?",
                  "В этом браузере на этом устройстве. Если удалить данные сайта, прогресс и серия занятий сбросятся.",
                ],
                [
                  "Как продлить серию?",
                  "Правильно решай хотя бы одну задачу каждый день. Для серии подходят и повторные решения, но XP начисляются только за первое.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <ChevronDown />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </section>
          </>
        ) : (
          <section className="wrap inner">
            {section === "daily" ? (
              <>
                {back("practice", "Практика")}
                <Daily
                  challenge={dailyChallenge}
                  onIssue={issueDailyTask}
                  onTaskComplete={completeDailyTaskStep}
                  onReveal={() => finishDailyTask("revealed")}
                />
              </>
            ) : section === "courses" ? (
              <>
                <h1>Все курсы</h1>
                <p>
                  {courses.length} направлений и {lessonCount} уроков: выбери
                  язык, начни с основ или продолжи с места остановки.
                </p>
                {catalog(true)}
              </>
            ) : section === "practice" ? (
              <>
                <h1>Практика</h1>
                <p>
                  Ищи тему или язык в каталоге из {lessonCount} уроков. Открывай
                  пояснения в формате документации и отмечай изученные темы.
                </p>
                {questBanner}
                <DocumentationHub go={go} />
                <label className="practice-search">
                  <Search size={19} aria-hidden="true" />
                  <input
                    type="search"
                    value={practiceQuery}
                    onChange={(event) => setPracticeQuery(event.target.value)}
                    placeholder="Найти тему или язык: циклы, Python, SQL…"
                    aria-label="Поиск уроков по теме или языку"
                  />
                </label>
                <div className="practice-courses">
                  {practiceCourses.map(({ item, index, lessons }) => (
                    <details
                      className="practice-course"
                      key={item.name}
                      open={!!query}
                    >
                      <summary>
                        <span>{item.name}</span>
                        <small>
                          {score(index)} / {item.lessons.length} пройдено ·{" "}
                          {lessons.length} найдено
                        </small>
                        <ChevronDown size={18} aria-hidden="true" />
                      </summary>
                      <div className="practice-list">
                        {lessons.map(({ lesson, lessonIndex }) => {
                          const path = `lesson/${index}/${lessonIndex}`;
                          return (
                            <button
                              key={lessonIndex}
                              className="row"
                              onClick={() => go(path)}
                            >
                              {done.includes(path) ? <Check /> : <Swords />}
                              <span>{lesson[0]}</span>
                              <ChevronRight />
                            </button>
                          );
                        })}
                      </div>
                    </details>
                  ))}
                  {practiceCourses.length === 0 && (
                    <p className="practice-empty" role="status">
                      Ничего не найдено. Попробуй изменить запрос.
                    </p>
                  )}
                </div>
              </>
            ) : section === "awards" ? (
              <>
                <div className="scene summit">
                  <h1>Достижения</h1>
                  <p>
                    Опыт: {xp} XP • Серия дней: {streak} • Открыто:{" "}
                    {awards.filter((a) => a[2]).length} из {awards.length}
                  </p>
                </div>
                <Week days={days} />
                <div className="steps">
                  {awards.map(([t, d, on], i) => (
                    <article
                      className={"panel reveal " + (on ? "won" : "")}
                      key={i}
                    >
                      <Trophy />
                      <h3>{t}</h3>
                      <p>{d}</p>
                      <small>{on ? "Получено" : "Не получено"}</small>
                    </article>
                  ))}
                </div>
              </>
            ) : section === "games" ? (
              <Games page={c} go={go} />
            ) : task && course ? (
              <article className="documentationLesson lesson">
                {back("course/" + ci, course.name)}
                <div className="docLessonMeta">
                  <small>{course.name} · документация</small>
                  <small>Урок {li + 1} из {course.lessons.length}</small>
                  <small>{done.includes(id) ? "Изучено" : "+25 XP за завершение"}</small>
                </div>
                <h1>{task[0]}</h1>
                <section className="docSection">
                  <h2>Понятие</h2>
                  <p>{task[1]}</p>
                </section>
                <section className="docSection">
                  <h2>Пример на {course.name}</h2>
                  <pre>{task[2]}</pre>
                </section>
                <section className="docSection">
                  <h2>Построчный разбор</h2>
                  <ol className="docCodeNotes">
                    {task[2].split("\n").map((line, index) => (
                      <li key={index}>
                        <code>{line || " "}</code>
                        <span>{explainCodeLine(line)}</span>
                      </li>
                    ))}
                  </ol>
                </section>
                <section className="docExplanation">
                  <h2>Итог</h2>
                  <p>{task[7]}</p>
                </section>
                <DocumentationLinks courseIndex={ci} />
                <div className="docLessonActions">
                  <button
                    className="primary"
                    disabled={done.includes(id)}
                    onClick={() => record(id)}
                  >
                    {done.includes(id) ? "Урок изучен" : "Отметить как изученное · +25 XP"}
                    {done.includes(id) ? <Check /> : <ArrowRight />}
                  </button>
                  <button
                    className="secondary"
                    onClick={() =>
                      go(
                        li === course.lessons.length - 1
                          ? "course/" + ci
                          : `lesson/${ci}/${li + 1}`,
                      )
                    }
                  >
                    {li === course.lessons.length - 1 ? "К программе курса" : "Следующий урок"}
                    <ArrowRight />
                  </button>
                </div>
              </article>
            ) : course ? (
              <>
                {back("courses", "Все курсы")}
                <div
                  className="scene"
                  style={{ backgroundImage: `url(./${art[ci]}.jpg)` }}
                >
                  <h1>{course.name}</h1>
                  <p>
                    {course.desc} Пройдено: {score(ci)} из {course.lessons.length}.
                  </p>
                  <button
                    className="primary"
                    onClick={() => go(`lesson/${ci}/${first(ci)}`)}
                  >
                    {score(ci) === course.lessons.length
                      ? "Повторить курс"
                      : score(ci)
                        ? "Продолжить"
                        : "Начать курс"}
                    <ArrowRight />
                  </button>
                </div>
                <div className="group">
                  <h3>Программа курса</h3>
                  {course.lessons.map((t, j) => (
                    <button
                      key={j}
                      className="row"
                      onClick={() => go(`lesson/${ci}/${j}`)}
                    >
                      {done.includes(`lesson/${ci}/${j}`) ? (
                        <Check />
                      ) : (
                        String(j + 1).padStart(2, "0")
                      )}{" "}
                      {t[0]}
                      <ChevronRight />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              back("home", "Главная")
            )}
          </section>
        )}
      </main>
      <footer className="wrap flex-wrap">
        {brand}
        <a
          className="hover:text-violet-300"
          href="./vexora-source.zip"
          download="vexora-source.zip"
        >
          Скачать исходники ↓
        </a>
        <button onClick={() => setMenu("help")}>Как это работает</button>
      </footer>
      {menu === "help" && (
        <div className="modal" onClick={() => setMenu("")}>
          <div
            className="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Как это работает"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Закрыть"
              className="close"
              onClick={() => setMenu("")}
            >
              <X />
            </button>
            <h2>Как это работает</h2>
            {steps}
            <button className="primary" onClick={() => go("courses")}>
              Выбрать курс <ArrowRight />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
