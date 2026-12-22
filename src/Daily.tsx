import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Lightbulb, Sparkles, Timer } from "lucide-react";
import { courses } from "./courses";
import { dailyTaskFamilies, normalizeCode, type DailyCodeTask } from "./dailyCoding";

const DAY_MS = 24 * 60 * 60 * 1000;

export type DailyChallenge = {
  courseIndex: number;
  tasks: DailyCodeTask[];
  taskIndex: number;
  issuedAt: number;
  status: "active" | "completed" | "revealed";
  finishedAt?: number;
};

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
  challenge,
  onIssue,
  onTaskComplete,
  onReveal,
}: {
  challenge?: DailyChallenge;
  onIssue: (courseIndex: number) => void;
  onTaskComplete: () => void;
  onReveal: () => void;
}) {
  const [courseIndex, setCourseIndex] = useState(0);
  const [source, setSource] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    setSource("");
    setFeedback("");
    setShowHint(false);
  }, [challenge?.taskIndex, challenge?.issuedAt]);

  const activeTask = challenge?.tasks?.[challenge.taskIndex];
  const course = challenge ? courses[challenge.courseIndex] : undefined;
  const family = dailyTaskFamilies[challenge?.courseIndex ?? courseIndex] ?? "python";
  const cooldownUntil =
    challenge && challenge.status !== "active" && challenge.finishedAt
      ? challenge.finishedAt + DAY_MS
      : 0;
  const remaining = Math.max(0, cooldownUntil - now);
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.ceil((remaining % 3600000) / 60000);
  const taskCount = challenge?.tasks?.length ?? 0;
  const canStart = !challenge || (challenge.status !== "active" && remaining === 0);
  const isActive = challenge?.status === "active" && !!activeTask;

  function checkCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeTask) return;
    const candidate = normalizeCode(source, family);
    const accepted = activeTask.accepted.some(
      (answer) => normalizeCode(answer, family) === candidate,
    );
    if (accepted) {
      setFeedback("");
      onTaskComplete();
    } else {
      setFeedback("Пока не совпадает с рабочим вариантом. Проверь синтаксис и попробуй ещё раз.");
    }
  }

  return (
    <div className="lesson daily">
      <div className="scene quest">
        <small>
          <Sparkles size={18} /> Задание дня · {challenge?.status === "revealed" ? "без награды" : challenge?.status === "completed" ? "125 XP получено" : "+125 XP"}
        </small>
        <h1>Напиши код сам</h1>
        <p>Выбери язык и реши от 2 до 4 случайных мини-заданий. Никаких вариантов ответа — только твой код.</p>
      </div>

      {isActive && activeTask && course && (
        <section className="dailyChallenge panel" aria-labelledby="challenge-title">
          <div className="dailyTaskMeta">
            <small>{course.name} · задание {challenge!.taskIndex + 1} из {taskCount}</small>
            <span>{challenge!.taskIndex + 1}/{taskCount}</span>
          </div>
          <h2 id="challenge-title">Твоя задача</h2>
          <p className="dailyPrompt">{activeTask.prompt}</p>
          <form onSubmit={checkCode}>
            <label htmlFor="daily-code">Твой код</label>
            <textarea
              id="daily-code"
              className="dailyCodeInput"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              rows={5}
              value={source}
              onChange={(event) => {
                setSource(event.target.value);
                setFeedback("");
              }}
              placeholder="Напиши решение здесь…"
              required
            />
            <button className="primary" type="submit">
              Проверить код <ArrowRight size={18} />
            </button>
          </form>
          {feedback && <p className="dailyWrong" role="alert">{feedback}</p>}
          <button
            type="button"
            className="back dailyHint"
            aria-expanded={showHint}
            onClick={() => setShowHint((visible) => !visible)}
          >
            <Lightbulb size={18} /> {showHint ? "Скрыть подсказку" : "Подсказка"}
          </button>
          {showHint && <p className="dailyHintText">{activeTask.hint}</p>}
          <button
            type="button"
            className="back dailyReveal"
            onClick={onReveal}
          >
            Открыть решение — награда сгорит
          </button>
        </section>
      )}

      {challenge && challenge.status !== "active" && (
        <section className="dailyCooldown panel" role="status">
          {remaining > 0 ? <Timer /> : challenge.status === "completed" ? <Check /> : <Lightbulb />}
          <div>
            <h2>{challenge.status === "completed" ? "Задание дня выполнено!" : "Решение открыто"}</h2>
            <p>
              {challenge.status === "completed"
                ? taskCount
                  ? `Пройдено ${taskCount} задания. Начислено 125 XP.`
                  : "Предыдущее задание выполнено. Начислено 125 XP."
                : "Решение открыто — за это задание XP не начислены."}{" "}
              {remaining > 0
                ? <>Следующее задание будет доступно через <strong>{hours} ч {minutes} мин</strong>.</>
                : "Теперь можно выбрать язык и получить новое задание."}
            </p>
          </div>
        </section>
      )}

      {challenge?.status === "revealed" && activeTask && (
        <section className="dailySolution panel" aria-label="Решение задания">
          <h3>Решение задания {challenge.taskIndex + 1}</h3>
          <pre>{activeTask.solution}</pre>
          <p>{activeTask.hint}</p>
        </section>
      )}

      {canStart && (
        <section className="dailyStart panel">
          <label htmlFor="daily-language">Выбери язык программирования</label>
          <div className="entry">
            <select
              id="daily-language"
              value={courseIndex}
              onChange={(event) => setCourseIndex(Number(event.target.value))}
            >
              {courses.map((item, index) => (
                <option key={item.name} value={index}>{item.name}</option>
              ))}
            </select>
            <button className="primary" onClick={() => onIssue(courseIndex)}>
              Получить задания <ArrowRight size={18} />
            </button>
          </div>
          <p>Будет случайно выбрано от 2 до 4 заданий. Все нужно решить кодом, чтобы получить 125 XP. Разбор можно открыть, но тогда награда сгорит; новый набор — через 24 часа.</p>
        </section>
      )}
    </div>
  );
}
