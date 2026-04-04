# AGENTS.md

## Project Overview
Excalidraw - це open-source whiteboard із візуальним стилем "намальовано від руки", live collaboration і end-to-end encrypted поширенням сцен. Цей репозиторій містить не лише публічний вебзастосунок, а весь Yarn workspaces monorepo: embeddable React-пакет, застосунок `excalidraw.com`, внутрішні пакети, приклади, скрипти й документацію. Архітектура тут browser-first і local-first: базовий сценарій працює в браузері, а поверх нього додані share links, collaboration rooms, Firebase-backed збереження файлів та export/import потоки. Будь-які зміни мають одночасно поважати поведінку продукту в `excalidraw-app/` і стабільність публічного API пакета `@excalidraw/excalidraw`.

## Tech Stack
- React 19 і React DOM 19 для UI.
- TypeScript 5.9 у всьому monorepo.
- Vite 5 для локальної розробки й production build.
- Yarn Classic workspaces (`yarn@1.22.22`) як єдиний менеджер пакетів.
- Vitest для тестів застосунку та пакетів.
- ESLint і Prettier зі спільними `@excalidraw/*` конфігами.
- Jotai для editor-level та app-level state management.
- Firebase і `socket.io-client` для collaboration та віддаленого збереження файлів.
- Vite PWA plugin для service worker і offline support у вебзастосунку.
- Docusaurus 2 у `dev-docs/` для документації розробників.

## Project Structure
- `excalidraw-app/`: оболонка вебзастосунку для `excalidraw.com`, де знаходяться bootstrapping, меню, sharing, collaboration UI, browser persistence, Firebase integration і app-specific Jotai state.
- `packages/excalidraw/`: головний embeddable React-пакет, який публікується як `@excalidraw/excalidraw`.
- `packages/common/`: спільні константи, helper-и, utility types і browser/runtime utilities.
- `packages/element/`: логіка моделей елементів, helper-и для елементів, трансформації та scene/element operations.
- `packages/math/`: геометрія та math helper-и, які використовуються в element та editor logic.
- `packages/utils/`: повторно використовувані utility helper-и для ширшої екосистеми Excalidraw.
- `examples/`: приклади інтеграції, зокрема Next.js і browser-script сценарії.
- `dev-docs/`: Docusaurus-сайт для документації розробки.
- `scripts/`: build, release, versioning, locale, wasm і font-related скрипти.
- `public/` і `excalidraw-app/index.html`: статичні assets і вхідна HTML-сторінка застосунку.
- `.github/workflows/`: CI для тестів, linting, Docker, size checks, locales coverage і semantic PR titles.

## Key Commands
- `yarn install`: встановити залежності workspace-ів.
- `yarn start`: запустити локальний Vite-застосунок з `excalidraw-app/`.
- `yarn build`: зібрати production bundle застосунку та version metadata.
- `yarn build:packages`: зібрати повторно використовувані workspace-пакети.
- `yarn test`: запустити Vitest.
- `yarn test:all`: виконати typecheck, eslint, prettier check і app tests.
- `yarn test:code`: запустити ESLint по `.js/.ts/.tsx`.
- `yarn test:typecheck`: виконати TypeScript-перевірку.
- `yarn test:coverage`: запустити Vitest з coverage.
- `yarn fix`: виконати форматування та lint autofix.
- `yarn start:example`: зібрати пакети й запустити browser-script example.
- `yarn --cwd dev-docs start`: локально запустити docs site, якщо зміни стосуються документації.

## Architecture
У runtime є два головні шари. `packages/excalidraw/index.tsx` експортує повторно використовуваний компонент `<Excalidraw />`, обгортає його в `EditorJotaiProvider`, ініціалізує editor state і віддає imperative API для embed-сценаріїв. `excalidraw-app/index.tsx` - це entrypoint вебзастосунку, який реєструє PWA service worker, підключає Sentry і рендерить `excalidraw-app/App.tsx`.

`excalidraw-app/App.tsx` є application shell. Саме тут reusable editor package поєднується з app-only поведінкою: welcome screen, main menu, sharing dialogs, collaboration triggers, theme/language handling, промо-банери, AI UI та sidebar integrations. App state відокремлений від editor internals через `excalidraw-app/app-jotai.ts`, тоді як reusable package використовує власний шар `editor-jotai`.

Persistence розділена за відповідальністю. `excalidraw-app/data/LocalData.ts` зберігає scene/app state у `localStorage`, а files/library data - в IndexedDB через `idb-keyval`. `excalidraw-app/data/index.ts` відповідає за collaboration links, backend import/export, compression і encryption-aware share flows. `excalidraw-app/data/firebase.ts` зберігає зашифровані сцени та binary files у Firestore і Firebase Storage.

Live collaboration реалізована в `excalidraw-app/collab/Collab.tsx` та пов'язаних модулях. Вона синхронізує scene updates, присутність курсорів, idle state і visible bounds через Socket.IO, а Firebase використовується для збереженого scene state та файлів. Формат room hash і encryption key є compatibility-sensitive, бо на нього спираються вже існуючі shared links.

Monorepo також жорстко розділяє повторно використовувану логіку по package boundaries. Editor-core або public API логіка має жити в `packages/excalidraw/`, а не в app shell. Низькорівневу shared logic слід виносити в `common`, `element`, `math` або `utils`, якщо її можна повторно використати в пакеті та прикладах.

## Conventions
- Використовуй Yarn, а не npm чи pnpm. Репозиторій очікує Yarn Classic workspaces.
- Віддавай перевагу TypeScript-first змінам і тримай типи явними. ESLint примусово вимагає `consistent-type-imports`.
- Дотримуйся чистого import ordering із групами імпортів і порожніми рядками між ними.
- Не імпортуй `jotai` напряму у feature code. Використовуй проєктні обгортки на кшталт `excalidraw-app/app-jotai.ts` або editor Jotai module.
- Усередині `packages/excalidraw/` не імпортуй із barrel-пакета `@excalidraw/excalidraw`; використовуй прямі relative imports. Це вже перевіряється ESLint.
- Поведінка reusable library має жити в `packages/excalidraw/`; app-only UX, Firebase wiring і логіка сайту мають залишатися в `excalidraw-app/`.
- Спершу шукай існуючі utility packages і helper-и, а не дублюй логіку в app layer.
- Перед відкриттям PR як мінімум запускай цільові перевірки для зміненої ділянки; для широких рефакторингів використовуй `yarn test:all`.
- У репозиторії є workflow на semantic PR title, тому назви PR мають бути структурованими й описовими.
- Якщо зміна торкається user-facing text або localization behavior, спочатку перевір існуючий i18n flow і лише потім додавай нові рядки.

## Do-Not-Touch / Constraints
- Не змінюй package manager і не додавай npm/pnpm lockfiles. Увесь workspace tooling побудований навколо Yarn.
- Не редагуй `packages/excalidraw/locales/*` напряму, якщо завдання не стосується саме generated locale artifacts; переклади керуються через Crowdin.
- Не змінюй легковажно share-link parsing, room hash format, encryption behavior або Firebase persistence contracts. Це compatibility- та security-sensitive частини.
- Не ламай межі між app/editor state, підключаючи raw Jotai stores чи хаотичні cross-layer imports.
- Не прибирай і не послаблюй Vite alias wiring у `excalidraw-app/vite.config.mts`, не перевіривши наслідки для package resolution у застосунку, прикладах і build-процесі.
- Не змінюй public API або export map у `packages/excalidraw/package.json`, не врахувавши downstream embedders.
- Не змінюй browser storage keys, IndexedDB usage або формати збережених сцен без явного migration plan.
- Не мисли цей проєкт як server-centric систему: це browser-first, local-first і canvas-driven застосунок.

## Working Notes For Agents
- Починай з визначення, до якого шару належить зміна: app shell, reusable editor package чи нижчий пакетний рівень.
- Коли дебажиш collaboration або sharing, перевіряй і transport/state code, і persistence/encryption code; такі баги рідко живуть в одному модулі.
- Якщо баг проявляється лише у hosted app, спершу порівняй поведінку `excalidraw-app/` з межею reusable package, а не патч library навмання.
- Для cross-package змін перевіряй і локальну поведінку застосунку, і вплив на package build/test.
