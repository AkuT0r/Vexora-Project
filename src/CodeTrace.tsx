import { useEffect, useRef, type ReactNode } from "react";
import { CodeXml } from "lucide-react";
import { Mascot } from "./Mascot";

export type TraceLine = { line: number; text: string };

/**
 * Панель «код + объяснение»: подсвечивает текущую строку,
 * показывает рассказ Векса и журнал выполнения. По необходимости
 * строки можно превратить в доступные кнопки выбора.
 */
export function CodeTrace({
  title = "Как выполняется код",
  code,
  line,
  text,
  log,
  controls,
  onSelectLine,
  selectedLine,
}: {
  title?: string;
  code: string[];
  line: number;
  text: string;
  log: TraceLine[];
  controls: ReactNode;
  onSelectLine?: (line: number) => void;
  selectedLine?: number | null;
}) {
  const box = useRef<HTMLDivElement>(null);
  const cons = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = box.current;
    const el = host?.querySelector(".cl.on") as HTMLElement | null;
    if (el && host)
      host.scrollTop = el.offsetTop - host.clientHeight / 2 + el.clientHeight / 2;
  }, [line]);
  useEffect(() => {
    const el = cons.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);
  return (
    <aside className="trace panel">
      <h3>
        <CodeXml /> {title}
      </h3>
      <div className="codebox" ref={box}>
        {code.map((c, i) => {
          const className =
            "cl" +
            (line === i + 1 ? " on" : "") +
            (c.trimStart().startsWith("//") ? " cmt" : "") +
            (onSelectLine ? " pick" : "") +
            (selectedLine === i + 1 ? " selected" : "");
          const content = (
            <>
              <b>{i + 1}</b>
              <span>{c || " "}</span>
            </>
          );
          return onSelectLine ? (
            <button
              key={i}
              type="button"
              className={className}
              aria-label={`Выбрать строку ${i + 1}: ${c || "пустая строка"}`}
              aria-pressed={selectedLine === i + 1}
              onClick={() => onSelectLine(i + 1)}
            >
              {content}
            </button>
          ) : (
            <div key={i} className={className}>
              {content}
            </div>
          );
        })}
      </div>
      <div className="narrate" role="status">
        <Mascot className="mini" title="Векс объясняет код" />
        <p>{text}</p>
      </div>
      <div className="console" ref={cons} aria-label="Журнал выполнения">
        {log.length === 0 ? (
          <span>Журнал пуст — соверши ход, чтобы начать выполнение.</span>
        ) : (
          log.map((l, i) => (
            <div key={i}>
              <i>{l.line}</i> {l.text}
            </div>
          ))
        )}
      </div>
      <div className="trace-ctl">{controls}</div>
    </aside>
  );
}
