# 🌿 Herbarus

> Чай с травами и травяные напитки с заботой в каждой детали.

Модульное **React + TypeScript** приложение: каталог авторских купажей, интерактивный ритуал «Послание на ярлычке», философия бренда и блок «Где купить».

<p align="left">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/CSS_Modules-scoped-1572B6?logo=css3&logoColor=white" alt="CSS Modules" />
  <img src="https://img.shields.io/badge/GitHub_Pages-ready-222222?logo=github&logoColor=white" alt="GitHub Pages" />
</p>

---

## 📖 Оглавление

- [О проекте](#-о-проекте)
- [Стек](#-стек)
- [Структура проекта](#-структура-проекта)
- [Запуск](#-запуск)
- [Сборка](#-сборка)
- [Деплой на GitHub Pages](#-деплой-на-github-pages)
- [Функциональность](#-функциональность)
- [Архитектурные решения](#-архитектурные-решения)
- [Лицензия](#-лицензия)

---

## 🌱 О проекте

Herbarus — это не просто сайт о чае, а тёплый цифровой ритуал. Пользователь может:

- выбрать купаж под настроение из 12 вкусов;
- «заварить паузу» — потянуть зелёный ярлычок и получить персональное предсказание;
- перейти от предсказания к подходящему вкусу в каталоге;
- узнать, где заказать чай.

Вся вёрстка, анимации и интерактив перенесены из исходного монолитного HTML в модульную архитектуру без потерь.

---

## 🛠 Стек

| Технология | Назначение |
|---|---|
| **React 18** | UI-библиотека |
| **TypeScript 5** | строгая типизация |
| **Vite 5** | сборка и dev-сервер |
| **CSS Modules** | изолированные стили компонентов |
| **CSS-переменные** | светлая и тёмная темы |
| **GitHub Actions** | автодеплой на GitHub Pages |

---

## 📁 Структура проекта

```text
herbarus/
├── public/
│   ├── favicon.svg
│   ├── hero/
│   │   └── hero-illustration.svg
│   ├── products/
│   │   └── *.webp | *.jpg | *.svg
│   └── shops/
│       └── *.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header/
│   │   │   ├── Footer/
│   │   │   └── PaperGrain/
│   │   ├── ui/
│   │   │   ├── Button/
│   │   │   ├── SectionIntro/
│   │   │   └── Toast/
│   │   └── sections/
│   │       ├── Hero/
│   │       ├── Ritual/
│   │       ├── Story/
│   │       ├── Catalog/
│   │       └── Shops/
│   ├── constants/
│   │   ├── categories.ts
│   │   ├── contacts.ts
│   │   └── index.ts
│   ├── data/
│   │   ├── products.ts
│   │   ├── quotes.ts
│   │   ├── shops.ts
│   │   ├── storyItems.ts
│   │   ├── navigation.ts
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── useRevealOnScroll.ts
│   │   ├── useToast.ts
│   │   ├── useCatalogFilter.ts
│   │   ├── useBrewRitual.ts
│   │   └── index.ts
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   └── animations.css
│   ├── types/
│   │   ├── product.ts
│   │   ├── quote.ts
│   │   ├── shop.ts
│   │   ├── story.ts
│   │   ├── navigation.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── scroll.ts
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 🚀 Запуск

```bash
npm install
npm run dev
```

Приложение откроется на [http://localhost:5173](http://localhost:5173).

---

## 📦 Сборка

```bash
npm run build
npm run preview
```

Готовая сборка лежит в `dist/`.

---

## 🌐 Деплой на GitHub Pages

1. В `vite.config.ts` укажи имя репозитория:

```ts
export default defineConfig({
    plugins: [react()],
    base: '/herbarus/',
});
```

2. Запушь изменения в ветку `main`.
3. Workflow `.github/workflows/deploy.yml` автоматически соберёт и опубликует сайт.
4. В настройках репозитория: **Settings → Pages → Source → GitHub Actions**.
5. Сайт будет доступен по адресу:

```text
https://<username>.github.io/herbarus/
```

> 💡 Все пути к изображениям строятся через `import.meta.env.BASE_URL`, поэтому корректно работают и локально, и на GitHub Pages.

---

## ✨ Функциональность

- 🌗 **Тёмная и светлая темы** — переключение сохраняется в `localStorage`
- 🍵 **Каталог купажей** — фильтрация по категориям, аккордеон с рецептом и фудпейрингом
- 🏷 **Ритуал «Послание на ярлычке»** — drag зелёного ярлычка, анимация заваривания, 60 предсказаний
- 🔗 **Переход к купажу** — из предсказания к подходящему вкусу с подсветкой карточки
- 🔔 **Toast-уведомления**
- 🎞 **Reveal-анимации** при прокрутке (IntersectionObserver)
- 📱 **Адаптив** — от iPhone SE до широких экранов

---

## 🧩 Архитектурные решения

### Слои

| Слой | Ответственность |
|---|---|
| `types/` | строгие интерфейсы домена |
| `constants/` | неизменяемые константы (категории, контакты) |
| `data/` | статический контент (товары, предсказания, магазины) |
| `hooks/` | бизнес-логика и состояние |
| `components/ui/` | переиспользуемые UI-примитивы |
| `components/layout/` | каркас страницы |
| `components/sections/` | крупные смысловые блоки |
| `styles/` | глобальные переменные, reset, анимации |
| `utils/` | вспомогательные функции |

### Принципы

- **Никакого `any`** — строгая типизация всех пропсов и данных.
- **Бизнес-логика в хуках** — компоненты остаются «тонкими».
- **CSS Modules** — стили изолированы, глобальные только переменные и утилиты.
- **Данные отдельно от UI** — контент легко править без изменения компонентов.
- **`import.meta.env.BASE_URL`** — единый способ строить пути к статике.

---

## 📄 Лицензия

© 2023 – 2026 ООО «Гербарика». Все права защищены.

С заботой в каждой детали · **Herbarus**
