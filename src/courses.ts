import {
  buildLessons,
  coreTopics,
  frontendTopics,
  newTracks,
  sqlTopics,
  deepTopics,
} from "./curriculum";

const starterCourses = [
 {name:'Python',desc:'Научись работать с данными и автоматизировать задачи.',lessons:[
 ['Первая программа','print() выводит значение на экран. Текст нужно заключить в кавычки.','print("Привет")','Что появится на экране?','Привет','"Привет"','print','Кавычки обозначают границы строки и не выводятся.'],
 ['Переменные','Переменная хранит значение. Знак = присваивает ей новое значение.','xp = 10\nxp = xp + 5\nprint(xp)','Сколько очков у героя?','15','5','10','Второе присваивание заменяет 10 на 10 + 5.'],
 ['Условия','Блок if выполняется, когда условие истинно. Иначе выполняется блок else. Отступы задают границы блоков.','keys = 2\nif keys > 2:\n    print("Вход")\nelse:\n    print("Стоп")','Что выведет программа?','Стоп','Вход','2','Два равно двум, но не больше двух.'],
 ['Циклы','Цикл for повторяет действие для каждого элемента. range(n) даёт числа от 0 до n, не включая n.','for i in range(3):\n    print(i)','Какое число выведется последним?','2','3','4','Цикл переберёт 0, 1 и 2.'] ]},
 {name:'JavaScript',desc:'Оживи веб-страницы и создай свою первую игровую логику.',lessons:[
 ['Консоль','console.log() показывает результат выражения в консоли браузера. Оператор + соединяет строки.','console.log("1" + "2")','Что выведет консоль?','12','3','1 + 2','Оба значения в кавычках, поэтому это строки.'],
 ['Счётчик','Объявляй изменяемые переменные с помощью let. Оператор ++ увеличивает число на единицу.','let lives = 3;\nlives++;','Сколько жизней теперь?','4','2','3','Инкремент прибавляет одну жизнь.'],
 ['Массивы','Массив хранит упорядоченный список. Индекс первого элемента — 0.','const bag = ["меч", "щит", "лук"];\nconsole.log(bag[1]);','Что выберет герой?','щит','меч','лук','Элемент с индексом 1 идёт вторым.'],
 ['Функции','Функции позволяют повторно использовать код. return возвращает результат вызова.','function hit(x) {\n  return x * 2;\n}\nconsole.log(hit(6));','Чему равен урон?','12','6','8','Вместо x подставляется 6, затем число удваивается.']]},
 {name:'HTML и CSS',desc:'Собери страницу с нуля и научись управлять её стилями.',lessons:[
 ['Заголовки','HTML задаёт структуру документа. Теги h1–h6 обозначают заголовки разных уровней.','<h1>Карта мира</h1>','Какой тег задаёт заголовок первого уровня?','<h1>','<p>','<h6>','h1 — главный уровень, а p обозначает абзац.'],
 ['Ссылки','Тег a создаёт ссылку. Атрибут href хранит адрес назначения.','<a href="/map">Карта</a>','Куда ведёт ссылка?','/map','Карта','href','Карта — видимая надпись, адрес находится в кавычках.'],
 ['Селекторы','CSS меняет оформление. Точка перед именем выбирает класс, решётка — идентификатор.','.hero { color: gold; }','Какой атрибут нужен элементу?','class="hero"','id="hero"','name="hero"','Селектор .hero действует на класс hero.'],
 ['Отступы','padding — внутренний отступ, margin — внешний. По умолчанию ширина содержимого не включает padding.','div { width: 60px; padding: 10px; }','Ширина блока без рамок с учётом отступов?','80px','70px','60px','Добавляем по 10 пикселей слева и справа.']]},
 {name:'SQL',desc:'Изучай базы данных и находи нужные записи с помощью запросов.',lessons:[
 ['Выборка','SELECT определяет нужные столбцы, FROM — таблицу.','SELECT name FROM heroes;','Как называется таблица?','heroes','name','SELECT','Название таблицы следует за FROM.'],
 ['Фильтры','WHERE оставляет строки, которые подходят под условие.','SELECT * FROM heroes WHERE xp >= 50;','Какой герой попадёт в результат?','50 XP','49 XP','10 XP','Знак >= включает граничное значение.'],
 ['Сортировка','ORDER BY сортирует строки. DESC означает убывание, ASC — возрастание.','SELECT xp FROM heroes ORDER BY xp DESC;','Какое из трёх значений будет первым?','80','20','40','При убывании первым идёт максимум.'],
 ['Подсчёт','COUNT(*) считает число строк, соответствующих условиям.','SELECT COUNT(*) FROM heroes;','В таблице 5 героев. Что вернёт запрос?','5','0','Все имена','Результат — одно число, количество записей.']]}
];

function extendStarter(index: number, topics: typeof coreTopics, family: string) {
  const starter = starterCourses[index];
  return {
    ...starter,
    lessons: [
      ...starter.lessons,
      ...buildLessons(topics, { name: starter.name, family }, starter.lessons.length),
      ...buildLessons(deepTopics, { name: starter.name, family }, starter.lessons.length + topics.length),
    ],
  };
}

export const courses = [
  extendStarter(0, coreTopics.slice(4), "python"),
  extendStarter(1, coreTopics.slice(4), "javascript"),
  {
    ...starterCourses[2],
    lessons: [
      ...starterCourses[2].lessons,
      ...buildLessons(frontendTopics, { name: starterCourses[2].name, family: "web" }, 4),
      ...buildLessons(deepTopics, { name: starterCourses[2].name, family: "web" }, 4 + frontendTopics.length),
    ],
  },
  {
    ...starterCourses[3],
    lessons: [
      ...starterCourses[3].lessons,
      ...buildLessons(sqlTopics, { name: starterCourses[3].name, family: "sql" }, 4),
      ...buildLessons(deepTopics, { name: starterCourses[3].name, family: "sql" }, 4 + sqlTopics.length),
    ],
  },
  ...newTracks.map((track) => ({
    ...track,
    lessons: [...buildLessons(coreTopics, track), ...buildLessons(deepTopics, track, coreTopics.length)],
  })),
];

export const lessonCount = courses.reduce((sum, course) => sum + course.lessons.length, 0);
