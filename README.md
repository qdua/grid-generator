# Grid Generator for Illustrator

Панель для **Adobe Illustrator** (CC 2019 і новіші), яка одним кліком будує сітку на активній монтажній області: 40 типів, від колонок, бенто й веб-макета до золотої спіралі та друкарських фальців.

🇬🇧 [English below](#english)

![Grid Generator: бенто-сітка / bento grid](docs/screenshots/01-bento.png)

## Можливості

- **40 сіток** в одній панелі: для вебу, поліграфії, логотипів, іконок, леттерингу, соцмереж та ілюстрації.
- **Живий перегляд:** змінюєте число, і сітка одразу перебудовується.
- **Напрямні або лінії:** «Зробити лініями» перетворює сітку на звичайні контури вибраного кольору й товщини.
- **Дві сітки разом:** наприклад, колонки й правило третин.
- **Власні сітки:** збережіть налаштування під своєю назвою.
- **Експорт у SVG** і зміна розміру монтажної області за готовими форматами.
- Українська й англійська мови, темна і світла теми Illustrator.

### Усі 40 сіток

| Група | Сітки |
|---|---|
| Макет і веб | Колонки, Модульна, Бенто, Веб-макет, Ієрархічна, Асиметричні колонки, Складені колонки, Шапка і підвал |
| Книги й тексти | Рукопис, Базові лінії, Леттеринг, Модулі + базова лінія, Журнальний розворот, Діаграма Віллара, Календар |
| Друк і пакування | Друк і фальц, Обкладинка книги, Коробка, Розкладка на аркуш |
| Логотипи, іконки, соцмережі | Конструктор логотипа, Сітка іконки, Безпечні зони |
| Композиція | Правило третин, Правило п'ятих, Золотий перетин, Золота спіраль, Золоті рамки, Фібоначчі, Арматура, Рамка пропорцій, Діагональна |
| Геометрія | Квадратна, Концентрична, Радіальна, Полярна, Перспектива, Крапкова, Ізометрична, Трикутна, Шестикутна |

## Приклади

Знімки зроблено в браузерному демо: та сама панель, поруч полотно замість Illustrator. / Taken in the browser demo: the same panel next to a canvas instead of Illustrator.

| | |
|---|---|
| ![Web Layout](docs/screenshots/02-web-layout.png)<br>**Веб-макет** / Web Layout | ![Golden Spiral](docs/screenshots/03-golden-spiral.png)<br>**Золота спіраль** / Golden Spiral |
| ![Icon Keylines](docs/screenshots/04-icon-keylines.png)<br>**Сітка іконки** / Icon Keylines | ![Calendar](docs/screenshots/05-calendar.png)<br>**Календар** / Calendar |
| ![Book Cover](docs/screenshots/06-book-cover.png)<br>**Обкладинка книги** / Book Cover | ![Tuck Box](docs/screenshots/07-tuck-box.png)<br>**Коробка** / Tuck Box |
| ![Perspective](docs/screenshots/08-perspective.png)<br>**Перспектива** / Perspective | |

Спробувати без Illustrator: відкрийте `index.html` у браузері. / Try it without Illustrator: open `index.html` in a browser.

## Встановлення

Завантажте й **розпакуйте** весь ZIP, потім:

- **macOS:** `bash panel/install.sh` у Terminal. Видалення: `bash panel/install.sh --uninstall`.
- **Windows:** двічі клацніть `panel\install.bat`. Видалення: `install.bat --uninstall`.

Перезапустіть Illustrator і відкрийте **Window → Extensions → Grid Generator**.

Панель не має підпису Adobe, тому установник вмикає для поточного користувача режим розробника CEP (`PlayerDebugMode`). Він дозволяє непідписані розширення.

## Сумісність

| Середовище | Стан |
|---|---|
| Illustrator 2026 (30.8), macOS | сценарії малювання перевірено |
| Illustrator CC 2019 – 2025, macOS | має працювати; інтерфейс перевірено в Chromium 68, 74, 88 |
| Illustrator CC 2019 – 2026, Windows x64 | має працювати; у Windows ще не запускали |
| Windows на ARM, нативний Illustrator | не працює: [Illustrator не підтримує там розширення](https://community.adobe.com/questions-652/arm-illustrator-2027-and-cep-extensions-1656648) |

## Як працює

- Клік по плитці будує сітку й замінює попередню на цій монтажній області.
- Сітка — заблокована група «Grid Generator». За замовчуванням це напрямні, з «Створити як обводки» — звичайні лінії.
- «Зробити лініями» перетворює готову сітку на звичайні контури вибраного кольору й товщини. Наступна сітка їх не замінить.
- «Перегляд» вимкнено: зміни застосовує кнопка «Застосувати».
- «Веб-макет»: виберіть готовий макет або збирайте свій із шапки, секцій, сайдбарів і футера.
- «Друк і фальц»: монтажна область — це обрізний формат, виліт іде за її межі.
- «Розкладка на аркуш»: монтажна область — це аркуш.
- «Конструктор логотипа»: виділіть знак і натисніть «Взяти виділене».
- «Обкладинка книги» рахує корінець із кількості сторінок і товщини паперу, «Коробка» — розгортку. «Підігнати монтажну область» ставить потрібний розмір. Лінії згину — пунктир.
- «Монтажні області» змінюють розмір активної монтажної області.

## Безпечні зони

Відступи в px зверху / справа / знизу / зліва. Платформи їх змінюють, тому перед великою кампанією звіряйтеся з їхніми шаблонами. Таблиця `NET` — в `engine.js`.

| Майданчик | Відступи | Джерело |
|---|---|---|
| Stories | 269 / 65 / 384 / 65 | [adnabu.com](https://blog.adnabu.com/meta-ads/meta-safe-zones/) (14%, 6%, 20%) |
| Reels | 269 / 65 / 672 / 65 | [adnabu.com](https://blog.adnabu.com/meta-ads/meta-safe-zones/) (14%, 6%, 35%) |
| TikTok | 240 / 120 / 660 / 120 | [merginit.com](https://merginit.com/tools/safe-zone-checker/tiktok) |
| YouTube Shorts | 288 / 192 / 672 / 48 | [Google, PDF](https://services.google.com/fh/files/misc/universalsafezones-youtube.pdf) |
| Банер YouTube | центр 1546 × 423 з 2560 × 1440 | [havecamerawilltravel.com](https://havecamerawilltravel.com/workflow/youtube-banner-size/) |

## Файли

- `panel/js/engine.js` — геометрія сіток
- `panel/js/panel.js` — інтерфейс
- `panel/jsx/host.jsx` — малювання в Illustrator
- `index.html` — демо в браузері

## English

**Grid Generator for Illustrator** is a panel for **Adobe Illustrator** (CC 2019 and later) that builds a grid on the active artboard in one click: 40 types, from columns, bento and web layouts to golden spirals, book covers, box dielines and print folds. The interface is in English and Ukrainian.

**Features.** Live preview, guides or real strokes, two grids at once, saved custom grids, SVG export, artboard presets, safe zones for social media, automatic book spine width, light and dark themes. See the [screenshots](#приклади).

**Install.** Download and **extract** the whole ZIP, then:

- **macOS:** run `bash panel/install.sh` in Terminal. Remove: `bash panel/install.sh --uninstall`.
- **Windows:** double-click `panel\install.bat`. Remove: `install.bat --uninstall`.

Restart Illustrator and open **Window → Extensions → Grid Generator**. The panel is not signed by Adobe, so the installer turns on CEP developer mode (`PlayerDebugMode`) for the current user, which allows unsigned extensions.

**Use.** Click a tile to build a grid; it replaces the previous one on that artboard. Grids are guides by default. **Convert to strokes** turns the grid into regular paths that the next grid will not replace.

**Compatibility.** Drawing is tested in Illustrator 2026 on macOS; the interface is also tested in Chromium 68, 74 and 88, close to the engines of older versions. It has not been run on Windows yet. Native Illustrator on Windows ARM [does not support extensions](https://community.adobe.com/questions-652/arm-illustrator-2027-and-cep-extensions-1656648).
