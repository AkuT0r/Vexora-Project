export type DailyCodeTask = {
  prompt: string;
  solution: string;
  accepted: string[];
  hint: string;
};

export const dailyTaskFamilies = [
  "python", "javascript", "web", "sql", "typescript", "java", "csharp", "cpp",
  "go", "rust", "php", "kotlin", "swift", "ruby", "bash", "dart",
] as const;

function task(
  prompt: string,
  solution: string,
  hint: string,
  accepted: string[] = [],
): DailyCodeTask {
  return { prompt, solution, hint, accepted: [solution, ...accepted] };
}

function buildTasks(family: string, a: number, b: number): DailyCodeTask[] {
  if (family === "web") {
    return [
      task(
        'Напиши HTML-заголовок первого уровня с текстом «VEXORA».',
        "<h1>VEXORA</h1>",
        "Используй парные теги h1: открывающий и закрывающий.",
      ),
      task(
        'Напиши CSS-правило, которое задаёт тексту карточки фиолетовый цвет: класс называется .card.',
        ".card { color: purple; }",
        "Селектор класса начинается с точки, а свойство цвета называется color.",
        [".card{color:purple}"],
      ),
      task(
        'Создай HTML-ссылку на /courses с надписью «Курсы».',
        '<a href="/courses">Курсы</a>',
        "У ссылки адрес задаёт атрибут href.",
      ),
      task(
        'Напиши CSS-правило, которое включает flex-раскладку для .box.',
        ".box { display: flex; }",
        "Нужны селектор .box и свойство display со значением flex.",
        [".box{display:flex}"],
      ),
    ];
  }
  if (family === "sql") {
    return [
      task(
        `Напиши SQL-запрос: сложи ${a} и ${b}, назови столбец результата total.`,
        `SELECT ${a} + ${b} AS total;`,
        "Начни с SELECT, а результату задай псевдоним через AS.",
      ),
      task(
        "Выбери имена героев с опытом не меньше 10 из таблицы heroes.",
        "SELECT name FROM heroes WHERE xp >= 10;",
        "Нужны столбец name, таблица heroes и условие WHERE xp >= 10.",
      ),
      task(
        "Посчитай количество строк в таблице heroes.",
        "SELECT COUNT(*) FROM heroes;",
        "Агрегат COUNT(*) считает все строки таблицы.",
      ),
      task(
        "Выведи имена из heroes, отсортировав записи по xp от большего к меньшему.",
        "SELECT name FROM heroes ORDER BY xp DESC;",
        "Добавь ORDER BY xp DESC после имени таблицы.",
      ),
    ];
  }

  const output = (expr: string) => {
    switch (family) {
      case "python": return `print(${expr})`;
      case "javascript":
      case "typescript": return `console.log(${expr});`;
      case "java": return `System.out.println(${expr});`;
      case "csharp": return `Console.WriteLine(${expr});`;
      case "cpp": return `std::cout << ${expr} << std::endl;`;
      case "go": return `fmt.Println(${expr})`;
      case "rust": return `println!("{}", ${expr});`;
      case "php": return `echo ${expr};`;
      case "kotlin": return `println(${expr})`;
      case "swift": return `print(${expr})`;
      case "ruby": return `puts ${expr}`;
      case "bash": return `echo $(( ${expr} ))`;
      case "dart": return `print(${expr});`;
      default: return `print(${expr})`;
    }
  };
  const variable = (() => {
    switch (family) {
      case "python": case "ruby": return `score = ${a}`;
      case "javascript": return `let score = ${a};`;
      case "typescript": return `let score: number = ${a};`;
      case "java": case "csharp": case "cpp": return `int score = ${a};`;
      case "go": return `score := ${a}`;
      case "rust": return `let score = ${a};`;
      case "php": return `$score = ${a};`;
      case "kotlin": return `val score = ${a}`;
      case "swift": return `let score = ${a}`;
      case "bash": return `score=${a}`;
      case "dart": return `var score = ${a};`;
      default: return `score = ${a}`;
    }
  })();
  const conditional = (() => {
    const check = `score >= ${a}`;
    switch (family) {
      case "python": return `if ${check}:\n    print("доступ открыт")`;
      case "javascript": case "typescript": return `if (${check}) {\n  console.log("доступ открыт");\n}`;
      case "java": return `if (${check}) {\n  System.out.println("доступ открыт");\n}`;
      case "csharp": return `if (${check}) {\n  Console.WriteLine("доступ открыт");\n}`;
      case "cpp": return `if (${check}) {\n  std::cout << "доступ открыт";\n}`;
      case "go": return `if ${check} {\n  fmt.Println("доступ открыт")\n}`;
      case "rust": return `if ${check} {\n    println!("доступ открыт");\n}`;
      case "php": return `if (${check}) {\n  echo "доступ открыт";\n}`;
      case "kotlin": return `if (${check}) {\n  println("доступ открыт")\n}`;
      case "swift": return `if ${check} {\n    print("доступ открыт")\n}`;
      case "ruby": return `puts "доступ открыт" if ${check}`;
      case "bash": return `if (( ${check} )); then\n  echo "доступ открыт"\nfi`;
      case "dart": return `if (${check}) {\n  print("доступ открыт");\n}`;
      default: return `if (${check}) {}`;
    }
  })();
  const loop = (() => {
    switch (family) {
      case "python": return "for i in range(1, 4):\n    print(i)";
      case "javascript": case "typescript": return "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}";
      case "java": return "for (int i = 1; i <= 3; i++) {\n  System.out.println(i);\n}";
      case "csharp": return "for (int i = 1; i <= 3; i++) {\n  Console.WriteLine(i);\n}";
      case "cpp": return "for (int i = 1; i <= 3; i++) {\n  std::cout << i << std::endl;\n}";
      case "go": return "for i := 1; i <= 3; i++ {\n  fmt.Println(i)\n}";
      case "rust": return "for i in 1..=3 {\n    println!(\"{}\", i);\n}";
      case "php": return "for ($i = 1; $i <= 3; $i++) {\n  echo $i;\n}";
      case "kotlin": return "for (i in 1..3) {\n  println(i)\n}";
      case "swift": return "for i in 1...3 {\n    print(i)\n}";
      case "ruby": return "3.times do |i|\n  puts i + 1\nend";
      case "bash": return 'for i in 1 2 3; do\n  echo "$i"\ndone';
      case "dart": return "for (var i = 1; i <= 3; i++) {\n  print(i);\n}";
      default: return "for (let i = 1; i <= 3; i++) { print(i); }";
    }
  })();

  return [
    task(
      `Напиши фрагмент кода, который выводит сумму ${a} и ${b}.`,
      output(`${a} + ${b}`),
      "Используй команду вывода своего языка и сложи два числа.",
    ),
    task(
      `Объяви переменную score и присвой ей число ${a}.`,
      variable,
      "Проверь синтаксис объявления переменной в выбранном языке.",
      family === "javascript" ? [`const score = ${a};`] :
        family === "typescript" ? [`const score: number = ${a};`] :
        family === "rust" ? [`let mut score = ${a};`] :
        family === "kotlin" ? [`var score = ${a}`] :
        family === "swift" ? [`var score = ${a}`] :
        family === "dart" ? [`final score = ${a};`] :
        family === "go" ? [`var score = ${a}`] : [],
    ),
    task(
      `Напиши условный блок: если score не меньше ${a}, выведи «доступ открыт».`,
      conditional,
      "Сравни score с указанным числом оператором >= и выведи текст внутри условия.",
    ),
    task(
      "Напиши цикл, который выводит числа 1, 2 и 3 по порядку.",
      loop,
      "Используй цикл с началом 1 и условием, которое включает 3.",
    ),
  ];
}

export function createDailyTasks(
  courseIndex: number,
  random: () => number = Math.random,
): DailyCodeTask[] {
  const family = dailyTaskFamilies[courseIndex] ?? "python";
  const a = 4 + Math.floor(random() * 6);
  const b = 2 + Math.floor(random() * 7);
  const pool = buildTasks(family, a, b);
  const count = 2 + Math.floor(random() * 3);
  const indices = pool.map((_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count).map((index) => pool[index]);
}

export function normalizeCode(value: string, family: string): string {
  const source = value.trim().replace(/\r\n?/g, "\n");
  let normalized = "";
  let quote = "";
  let escaped = false;
  for (const character of source) {
    if (quote) {
      normalized += character;
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
    } else if (character === "\\\"" || character === "'" || character === "`") {
      quote = character;
      normalized += character;
    } else if (!/\\s/.test(character)) {
      normalized += character;
    }
  }
  normalized = normalized.replace(/;+$/, "");
  if (family === "sql") normalized = normalized.toLowerCase();
  if (family === "web") normalized = normalized.replace(/;}/g, "}");
  return normalized;
}
