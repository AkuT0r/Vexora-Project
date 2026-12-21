# Контекст VEXORA

Русскоязычная учебная платформа. React 19 + TypeScript + Vite + Tailwind 4. Статический сайт без сервера и авторизации. Интерфейс и тексты — на русском. Сохранять тёмный индиго-фон, фиолетовые акценты, пиксельные миры, Manrope и Unbounded, адаптивность, анимации и prefers-reduced-motion.

Читайте выборочно по задаче:
- `src/App.tsx`: интерфейс, Pixel, hash-маршруты home, courses, course/i, lesson/i/j, practice, awards, меню, модальное окно, загрузчик и IntersectionObserver. Индексы с нуля. Прогресс localStorage `vexora-v1`: {done: string[], days: string[]}, ключи lesson/i/j, дни Date.toDateString(). Не меняйте порядок старых уроков без миграции. 25 XP за первое решение. Нет облачной синхронизации.
- `src/courses.ts`: Python, JavaScript, HTML и CSS, SQL по 4 урока. Урок = [название, теория, код, вопрос, верный ответ, два неверных ответа, объяснение]. При расширении проверить захардкоженные количества, награды и logos в App.
- `src/index.css`: стили, эффекты и брейкпоинты. `public/mountain.jpg` — герой и аватар; `public/{python,javascript,html,sql,quest,summit}.jpg` — сцены.
- `src/Daily.tsx`: маршрут daily, смена задач по местной дате, неделя активности. В vexora-v1 добавлен необязательный quests: string[] с датами решений по 50 XP. Прежние данные совместимы.
- `src/main.tsx` и `index.html` — запуск. `README.md` — перенос и GitHub.

После изменений: обновить этот краткий контекст при необходимости, добавить новые исходные файлы в список export.mjs, запустить `node export.mjs`, `npx tsc --noEmit`, `npm run build`. Распространять dist целиком. `public/vexora-source.zip` — публичный снимок исходников по ссылке в подвале, не коммитить его. Не добавлять секреты. История бесед в проект не включена.
