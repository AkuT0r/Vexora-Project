import { useEffect, useRef, type ReactNode } from "react";
import { CodeXml } from "lucide-react";
import { Mascot } from "./Mascot";

export type TraceLine = { line: number; text: string };

/**
 * Панель «код + объяснение»: подсвечивает текущую строку,
 * показывает рассказ Векса и журнал выполнения.
 */
export function CodeTrace({
  title = "Как выполняется код",
  code,
  line,
  text,
  log,
  controls,
}: {
  title?: string;
  code: string[];
  line: number;
  text: string;
  log: TraceLine[];
  controls: ReactNode;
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
        {code.map((c, i) => (
          <div
            key={i}
            className={
              "cl" +
              (line === i + 1 ? " on" : "") +
              (c.trimStart().startsWith("//") ? " cmt" : "")
            }
          >
            <b>{i + 1}</b>
            <span>{c || " "}</span>
          </div>
        ))}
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
