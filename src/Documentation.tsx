import { BookOpen, ExternalLink } from "lucide-react";
import { courses } from "./courses";

type DocLink = { label: string; href: string };
type LanguageDocs = {
  name: string;
  ruSummary: string;
  enSummary: string;
  en: DocLink[];
  ru: DocLink[];
  ruNote?: string;
};

export const languageDocs: LanguageDocs[] = [
  {
    name: "Python",
    ruSummary: "Универсальный язык с читаемым синтаксисом, динамической типизацией и большой стандартной библиотекой.",
    enSummary: "A general-purpose language with readable syntax, dynamic typing, and a rich standard library.",
    en: [{ label: "Python documentation · latest", href: "https://docs.python.org/3/" }],
    ru: [{ label: "Документация Python · русский перевод", href: "https://docs.python.org/ru/3/" }],
    ruNote: "Официальный сайт; переводы отдельных разделов могут отставать от английского оригинала.",
  },
  {
    name: "JavaScript",
    ruSummary: "Основной язык интерактивного веба; работает в браузерах и на сервере через среды вроде Node.js.",
    enSummary: "The core language of interactive web pages, also used on servers through runtimes such as Node.js.",
    en: [{ label: "MDN JavaScript guide", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }],
    ru: [{ label: "MDN JavaScript · русский", href: "https://developer.mozilla.org/ru/docs/Web/JavaScript" }],
    ruNote: "Перевод MDN поддерживается сообществом; новые страницы сначала могут появляться на английском.",
  },
  {
    name: "HTML и CSS",
    ruSummary: "HTML задаёт структуру веб-страницы, CSS — её оформление и адаптивную компоновку.",
    enSummary: "HTML defines page structure; CSS controls styling, layout, and responsive presentation.",
    en: [
      { label: "MDN HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { label: "MDN CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    ],
    ru: [
      { label: "MDN HTML · русский", href: "https://developer.mozilla.org/ru/docs/Web/HTML" },
      { label: "MDN CSS · русский", href: "https://developer.mozilla.org/ru/docs/Web/CSS" },
    ],
    ruNote: "MDN — живой справочник; русские переводы обновляются постепенно.",
  },
  {
    name: "SQL",
    ruSummary: "Декларативный язык запросов к реляционным базам данных; синтаксис и функции зависят от СУБД.",
    enSummary: "A declarative language for relational databases; exact syntax and functions vary by database engine.",
    en: [{ label: "PostgreSQL current manual", href: "https://www.postgresql.org/docs/current/" }],
    ru: [{ label: "PostgreSQL · актуальная документация на русском", href: "https://postgrespro.ru/docs/postgresql" }],
    ruNote: "Примеры VEXORA ориентированы на основы SQL; документация PostgreSQL описывает конкретную СУБД.",
  },
  {
    name: "TypeScript",
    ruSummary: "Надстройка над JavaScript со статическими типами; помогает обнаруживать ошибки до запуска программы.",
    enSummary: "JavaScript with a static type system that helps catch many mistakes before code runs.",
    en: [{ label: "TypeScript Handbook · official", href: "https://www.typescriptlang.org/docs/" }],
    ru: [],
    ruNote: "Надёжного актуального полного перевода Handbook на русский нет. Неофициальные старые зеркала могут быть устаревшими или небезопасными; русские пояснения есть в уроках VEXORA.",
  },
  {
    name: "Java",
    ruSummary: "Строго типизированный объектно-ориентированный язык и платформа для серверных и настольных приложений.",
    enSummary: "A statically typed, object-oriented language and platform for server and desktop applications.",
    en: [{ label: "Dev.java · learn and reference", href: "https://dev.java/learn/" }],
    ru: [{ label: "Metanit · Java на русском", href: "https://metanit.com/java/" }],
    ruNote: "Русскоязычный учебник сообщества; сверяй новые возможности JDK с актуальной документацией Dev.java.",
  },
  {
    name: "C#",
    ruSummary: "Современный язык платформы .NET с классами, обобщениями, LINQ и асинхронными возможностями.",
    enSummary: "A modern .NET language featuring classes, generics, LINQ, and asynchronous programming.",
    en: [{ label: "Microsoft Learn · C# guide", href: "https://learn.microsoft.com/en-us/dotnet/csharp/" }],
    ru: [{ label: "Microsoft Learn · C# на русском", href: "https://learn.microsoft.com/ru-ru/dotnet/csharp/" }],
    ruNote: "Официальная локализованная документация Microsoft Learn; версия языка указана внутри справочника.",
  },
  {
    name: "C++",
    ruSummary: "Компилируемый язык общего назначения с управлением ресурсами, шаблонами и стандартной библиотекой.",
    enSummary: "A compiled general-purpose language with resource management, templates, and a broad standard library.",
    en: [{ label: "cppreference · English", href: "https://en.cppreference.com/w/" }],
    ru: [{ label: "cppreference · русский", href: "https://ru.cppreference.com/w/" }],
    ruNote: "Справочник охватывает несколько стандартов C++; смотри отметку версии стандарта на конкретной странице.",
  },
  {
    name: "Go",
    ruSummary: "Компилируемый язык для сервисов и инструментов; известен простым синтаксисом и встроенной конкурентностью.",
    enSummary: "A compiled language for services and tools, known for simple syntax and built-in concurrency primitives.",
    en: [{ label: "Go documentation · official", href: "https://go.dev/doc/" }],
    ru: [{ label: "Metanit · Go на русском", href: "https://metanit.com/go/" }],
    ruNote: "Русский ресурс — учебный материал сообщества. Новые возможности сверяй со спецификацией и документацией Go.",
  },
  {
    name: "Rust",
    ruSummary: "Системный язык с владением и проверкой заимствований, помогающими безопасно управлять памятью.",
    enSummary: "A systems language whose ownership and borrowing rules help manage memory safely.",
    en: [{ label: "The Rust Book · current stable", href: "https://doc.rust-lang.org/stable/book/" }, { label: "Rust Reference", href: "https://doc.rust-lang.org/stable/reference/" }],
    ru: [{ label: "Книга Rust · перевод сообщества", href: "https://doc.rust-lang.ru/book/" }],
    ruNote: "Русский перевод заметно отстаёт от текущего Rust; используйте его для базовых идей, а изменения языка проверяйте по английской версии.",
  },
  {
    name: "PHP",
    ruSummary: "Серверный язык, часто используемый для веб-приложений; включает документацию по ядру и расширениям.",
    enSummary: "A server-side language widely used for web applications, with extensive core and extension references.",
    en: [{ label: "PHP Manual · English", href: "https://www.php.net/manual/en/" }],
    ru: [{ label: "Руководство PHP · русский перевод", href: "https://www.php.net/manual/ru/" }],
    ruNote: "Официальное руководство доступно на двух языках; свежесть перевода различается по разделам.",
  },
  {
    name: "Kotlin",
    ruSummary: "Статически типизированный язык для JVM, Android и других платформ; совместим с Java.",
    enSummary: "A statically typed language for the JVM, Android, and other targets, interoperable with Java.",
    en: [{ label: "Kotlin docs · official", href: "https://kotlinlang.org/docs/home.html" }],
    ru: [{ label: "Kotlinlang.ru · русский перевод", href: "https://kotlinlang.ru/" }],
    ruNote: "Перевод сообщества может отставать от текущей документации JetBrains; новые функции сверяйте с английской версией.",
  },
  {
    name: "Swift",
    ruSummary: "Язык Apple-платформ с безопасной системой типов, протоколами и современным управлением памятью.",
    enSummary: "The language for Apple platforms, with a safe type system, protocols, and modern memory management.",
    en: [{ label: "The Swift Programming Language · official", href: "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/" }, { label: "Swift documentation", href: "https://www.swift.org/documentation/" }],
    ru: [{ label: "SwiftBook · перевод на русский", href: "https://swiftbook.ru/doc/about-swift/" }],
    ruNote: "Русский перевод не поспевает за последними версиями Swift; актуальные изменения и режим Swift 6 смотри в официальном английском руководстве.",
  },
  {
    name: "Ruby",
    ruSummary: "Динамический язык с выразительным синтаксисом; часто применяется для веб-сервисов и автоматизации.",
    enSummary: "A dynamic language with expressive syntax, often used for web services and automation.",
    en: [{ label: "Ruby API docs · current branch", href: "https://docs.ruby-lang.org/en/master/" }, { label: "Ruby documentation portal", href: "https://www.ruby-lang.org/en/documentation/" }],
    ru: [{ label: "Документация Ruby · русский портал", href: "https://www.ruby-lang.org/ru/documentation/" }],
    ruNote: "Портал переведён на русский; API-справочник и сведения о последней версии доступны по английской ссылке.",
  },
  {
    name: "Bash",
    ruSummary: "Командная оболочка и язык сценариев для автоматизации задач в Unix-подобных системах.",
    enSummary: "A command shell and scripting language for automating tasks on Unix-like systems.",
    en: [{ label: "GNU Bash Reference Manual · current", href: "https://www.gnu.org/software/bash/manual/bash.html" }],
    ru: [],
    ruNote: "Актуального полного русского перевода официального руководства Bash нет; русские пояснения и примеры доступны в уроках VEXORA.",
  },
  {
    name: "Dart",
    ruSummary: "Язык с нулевой безопасностью типов для веба, серверов и кроссплатформенных приложений.",
    enSummary: "A language with sound null safety for web, server, and cross-platform applications.",
    en: [{ label: "Dart language guide · official", href: "https://dart.dev/language" }, { label: "Dart API reference", href: "https://api.dart.dev/" }],
    ru: [],
    ruNote: "Полного регулярно обновляемого русского перевода официальной документации нет; используйте русские уроки VEXORA вместе с английским справочником.",
  },
];

function Links({ links, lang }: { links: DocLink[]; lang: string }) {
  if (!links.length) return null;
  return (
    <div className="docLinkList">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {lang}: {link.label} <ExternalLink size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function DocumentationLinks({ courseIndex }: { courseIndex: number }) {
  const docs = languageDocs[courseIndex];
  if (!docs) return null;
  return (
    <details className="lessonReferences">
      <summary>
        <BookOpen size={18} /> Документация по {docs.name} · RU / EN
      </summary>
      <p>{docs.ruNote}</p>
      <Links links={docs.ru} lang="Русский" />
      <Links links={docs.en} lang="English" />
    </details>
  );
}

export function DocumentationHub({ go }: { go: (path: string) => void }) {
  return (
    <details className="documentationHub">
      <summary>
        <BookOpen size={20} />
        Справочник по всем языкам · документация RU / EN
      </summary>
      <p className="documentationIntro">
        Ссылки ведут на живые руководства и справочники издателей. Английская версия обычно обновляется первой; для русского перевода отмечено, если он может отставать или отсутствует.
      </p>
      <div className="documentationGrid">
        {languageDocs.map((docs, index) => (
          <article className="documentationCard" key={docs.name}>
            <h3>{docs.name}</h3>
            <p><strong>RU.</strong> {docs.ruSummary}</p>
            <p><strong>EN.</strong> {docs.enSummary}</p>
            <p className="documentationNote">{docs.ruNote}</p>
            <Links links={docs.ru} lang="Русский" />
            <Links links={docs.en} lang="English" />
            <button className="docCourseLink" onClick={() => go(`course/${index}`)}>
              Открыть уроки {courses[index]?.name}
            </button>
          </article>
        ))}
      </div>
    </details>
  );
}
