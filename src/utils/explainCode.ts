export function explainCodeLine(source: string): string {
  const line = source.trim();
  if (!line) return "Пустая строка отделяет логические части примера и не выполняет действие.";
  if (/^(#|\/\/|--|\/\*|\*|<!--)/.test(line)) {
    return "Это комментарий для читателя: он поясняет намерение, но не выполняется как команда.";
  }
  if (/^<\/?[a-z][\w-]*(\s|>|\/)/i.test(line)) {
    return "HTML-тег задаёт элемент страницы; атрибуты описывают его адрес, назначение или поведение.";
  }
  if (/^(SELECT|WITH|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\b/i.test(line)) {
    return "Ключевое слово SQL задаёт тип операции: чтение, изменение данных или структуры таблицы.";
  }
  if (/^FROM\b/i.test(line)) return "FROM указывает таблицу или источник строк запроса.";
  if (/^WHERE\b/i.test(line)) return "WHERE оставляет только строки, для которых условие истинно.";
  if (/^ORDER BY\b/i.test(line)) return "ORDER BY задаёт порядок строк в результате.";
  if (/^GROUP BY\b/i.test(line)) return "GROUP BY собирает строки в группы для агрегатных вычислений.";
  if (/^JOIN\b|\bJOIN\b/i.test(line)) return "JOIN связывает строки таблиц по указанному условию.";
  if (/^(@media|@supports|@keyframes|:root|[.#][\w-]+\s*\{)/.test(line)) {
    return "CSS-селектор или правило выбирает элементы и задаёт им визуальные свойства.";
  }
  if (/\}\s*else\b/.test(line)) return "Закрывает предыдущую ветку и начинает альтернативный путь выполнения.";
  if (/^\}/.test(line) || /^\)/.test(line) || /^\]/.test(line) || /^(end|fi|done)\b/i.test(line)) {
    return "Закрывающий токен завершает блок или выражение, начатое выше.";
  }
  if (/\b(if|else|elif|unless|switch|case|when)\b/.test(line)) {
    return "Условная конструкция выбирает, какой блок выполнить при заданном условии.";
  }
  if (/\b(for|while|foreach|loop|\.times)\b/.test(line)) {
    return "Цикл повторяет вложенное действие для элементов или пока условие остаётся истинным.";
  }
  if (/\b(return|yield)\b/.test(line)) {
    return "Оператор передаёт результат из функции вызывающему коду или итератору.";
  }
  if (/\b(print|puts|echo|console\.log|println|printf|WriteLine|cout)\b/.test(line)) {
    return "Команда вывода показывает вычисленное значение пользователю или в консоли.";
  }
  if (/^(import|from|require|include|using)\b/.test(line)) {
    return "Подключает модуль, библиотеку или пространство имён, чтобы использовать их возможности.";
  }
  if (/^(async|await|go\s+|spawn\b)/.test(line)) {
    return "Запускает или ожидает асинхронную операцию, не блокируя остальную логику дольше необходимого.";
  }
  if (/^(def|function|func|fn|fun|class|struct|interface|enum)\b/.test(line)) {
    return "Объявляет функцию или тип — именованную часть программы, которую можно вызывать или переиспользовать.";
  }
  if (/\b(const|let|var|val|final|int|string|bool|double)\b.*=|^\$?[\w$]+\s*(?:=|\+=|-=|:=)/.test(line)) {
    return "Объявляет или обновляет имя и связывает его с вычисленным значением.";
  }
  if (/\{\s*$/.test(line)) return "Открывает блок инструкций; связанные с ним команды находятся внутри фигурных скобок.";
  return "Эта строка дополняет выражение или передаёт значение следующей части программы.";
}
