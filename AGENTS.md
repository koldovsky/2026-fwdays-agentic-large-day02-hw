# AGENTS.md — контекст для AI та розробників

## Project Overview

Цей репозиторій — монорепозиторій **Excalidraw**: відкритий векторний редактор на canvas із підтримкою спільної роботи, бібліотек фігур, експорту PNG/SVG та локалізацій. Кореневий пакет приватний (`excalidraw-monorepo`); публічна бібліотека збирається з `packages/excalidraw`, а повноцінний застосунок живе в `excalidraw-app`. Завдання агента в цьому форку — поважати шари пакетів, безпеку (URL, імпорт файлів, SVG) і існуючі конвенції тестів.

## Tech Stack

- **Мова:** TypeScript
- **UI:** React 17–19, SCSS, частина UI на Radix primitives
- **Збірка застосунку:** Vite (`excalidraw-app`)
- **Тести:** Vitest, Testing Library, jsdom; canvas-mock де потрібно
- **Пакетний менеджер:** Yarn 1.x, workspaces
- **Лінтинг / формат:** ESLint (конфіги Excalidraw), Prettier

## Project Structure

- `excalidraw-app/` — Vite-застосунок, точка входу для локального запуску продукту
- `packages/excalidraw/` — основна бібліотека редактора (компоненти, data-шар, рендер)
- `packages/common/`, `packages/element/`, `packages/math/`, `packages/utils/` — спільні типи, геометрія, утиліти
- `examples/` — приклади інтеграції
- `scripts/` — збірка, реліз, допоміжні Node-скрипти
- `.cursor/rules/` — правила для Cursor Agent (доменні та модульні)
- `.cursor/commands/` — кастомні команди чату (`/review-code`, `/create-component`, …)

## Key Commands

| Команда | Призначення |
|--------|-------------|
| `yarn install` | Встановити залежності з кореня |
| `yarn start` | Dev-сервер застосунку (`excalidraw-app`) |
| `yarn build` | Продакшн-збірка застосунку |
| `yarn build:packages` | Збірка workspace-пакетів (common, math, element, excalidraw) |
| `yarn test:app` | Vitest |
| `yarn test:typecheck` | `tsc` по проєкту |
| `yarn test:code` | ESLint |
| `yarn fix` | Prettier + ESLint fix |

Перед PR бажано мінімум: `yarn test:typecheck`, релевантні тести та `yarn test:code`.

## Architecture

- **Рендеринг:** canvas + SVG-експорт; великий класовий `App` у `packages/excalidraw/components/App.tsx` координує сцену, інструменти та стан
- **Дані:** відновлення та міграції сцен у `packages/excalidraw/data/` (restore, reconcile)
- **Математика:** ізольований пакет `packages/math` без React
- **Збірка бібліотеки:** ESM-бандли пакетів через workspace-скрипти `build:esm`

Агенту не варто вводити залежності «вгору» по графу (наприклад, з `math` у `excalidraw` навпаки — ок, з `excalidraw` у `math` — ні).

## Conventions

- Дотримуватись існуючого стилю імпортів і імен файлів у кожному пакеті
- Користувацькі рядки — через систему перекладів, не довгі hardcoded тексти в прод-коді без ключів
- Git: змістовні коміти; гілки під завдання; PR описує мотивацію та ризики
- Cursor: для повторюваних дій використовувати `.cursor/commands/`; доменні обмеження — у `.cursor/rules/`

## Do-Not-Touch / Constraints

- Не ослаблювати безпеку: довільні URL, сирий HTML у DOM, обхід `restore` для `.excalidraw`
- Не змінювати ліцензійні заголовки та юридично чутливі файли без явного запиту
- Не комітити секрети (токени Firebase, analytics, GitHub PAT тощо); локальні зміни — у `.env.local`
- Масові рефакторинги `App.tsx` або data-міграцій без узгодження та тестів — уникати

## Bonus: MCP (Model Context Protocol)

У корені проєкту є `.cursor/mcp.json` з прикладом сервера **GitHub** (`@modelcontextprotocol/server-github`).

1. Створи GitHub PAT з потрібними scope (issues, pull requests — за задачею).
2. Експортуй змінну середовища `GITHUB_PERSONAL_ACCESS_TOKEN` перед запуском Cursor або налаштуй її в оточенні IDE (у `.cursor/mcp.json` використовується підстановка `${env:GITHUB_PERSONAL_ACCESS_TOKEN}`).
3. Увімкни MCP-сервер у налаштуваннях Cursor; після цього в чаті можна звертатись до GitHub API через інструменти сервера (наприклад, читання PR або issues) без копіювання вмісту вручну.

**Як перевірити:** після активації PAT відкрий панель MCP у Cursor і виконай тестовий запит (наприклад, отримати метадані репозиторію або список відкритих PR) — відповідь має прийти через MCP, а не лише з веб-пошуку.

## Bonus: Repomix skill

Згенеровано довідковий skill командою `npx repomix --skill-generate excalidraw-monorepo-reference --skill-output .cursor/skills/excalidraw-monorepo-reference -f` (з додатковими `--include` / `-i`, див. `references/files.md` у skill). У репозиторії збережено стислу версію без повного дампу всіх файлів; для повного пакунку запускай Repomix локально.
