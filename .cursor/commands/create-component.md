---
description: Створює або доповнює React UI-компонент для Excalidraw у правильному модулі монорепо, з TSX, SCSS, тестом і мінімальною інтеграцією
---

# /create-component

Створи новий UI-компонент або акуратно додай компонент у наявну feature-зону репозиторію Excalidraw.

## Вхід
`$ARGUMENTS`

Якщо в аргументах не вистачає лише одного критичного факту, постав одне коротке уточнення. Якщо контекст достатній, не зупиняйся на питаннях і одразу імплементуй.

## Scope команди

- Це команда для DOM/UI-компонентів на React + TypeScript.
- Не використовуй її для canvas renderer-ів, shape-моделей, actionManager actions, нових state-менеджерів або нових npm-залежностей.
- Перед написанням коду знайди 1-2 сусідні компоненти схожої складності й наслідуй локальні патерни, а не абстрактні best practices.

## Де має жити компонент

- `packages/excalidraw/components/**`:
  shared editor UI, який належить бібліотеці Excalidraw або перевикористовується всередині пакета.
- `excalidraw-app/components/**`:
  app-only UI для сайту, демо-обгортки, промо-блоків, sidebar-інтеграцій і host-specific поведінки.
- Якщо компонент логічно належить до наявної feature-папки (`Sidebar`, `FontPicker`, `welcome-screen`, `dropdownMenu`), додавай його туди, а не створюй нову верхньорівневу структуру.
- Не додавай компонент у публічний API `packages/excalidraw/index.tsx`, якщо користувач явно не просив зробити його зовнішньо доступним.

## Робочий ритуал

1. Зрозумій із `$ARGUMENTS`, що це за компонент, де він має жити і хто його споживає.
2. Знайди схожі компоненти в цій зоні коду та візьми з них структуру файлів, неймінг, стиль імпортів і підхід до тестування.
3. Створи або онови компонент мінімально необхідною кількістю файлів.
4. Підключи компонент у реальне місце використання. Не залишай мертвий код.
5. Якщо потрібні стани, використовуй наявні hooks/context і проєктні wrappers (`editor-jotai`, `app-jotai`, `useUIAppState`, `useExcalidrawSetAppState`), а не новий global state.
6. Для user-facing тексту використовуй `t()` або `useI18n`; для типів `import type`; для стилів колокований `.scss`, якщо він справді потрібен.
7. Якщо зміна поведінкова, додай тест поруч або в релевантний `tests/**`; якщо тесту немає, поясни чому.
8. Запусти найменшу доречну перевірку.

## Мінімальний набір файлів

- `ComponentName.tsx` або файл усередині релевантної feature-папки.
- `ComponentName.scss`, якщо окрема стилізація справді потрібна.
- `ComponentName.test.tsx`, якщо є поведінка, стани, keyboard/pointer взаємодія або важлива інтеграція.
- Інтеграційний файл, де компонент реально використовується.
- `packages/excalidraw/index.tsx` лише якщо компонент має стати частиною зовнішнього API пакета.

Не створюй зайві `index.ts`, helpers або barrel-файли без потреби.

## Валідація

Запускай найменшу доречну перевірку. Типові варіанти:

- `yarn test:app --watch=false packages/excalidraw/components/YourComponent.test.tsx`
- `yarn test:app --watch=false excalidraw-app/tests/YourFeature.test.tsx`
- `yarn test:code`
- Якщо чіпали типи або публічні експорти: `yarn test:typecheck`

Якщо якусь перевірку не вдалося запустити, напиши причину і не приховуй це.

## Очікуваний вихід

Після виконання коротко покажи:

- які файли створено або змінено;
- де компонент підключено;
- які перевірки запускались і що пройшло;
- чи змінювався публічний API пакета;
- що залишилось поза scope, якщо свідомо щось не робив.

## Приклади використання

- `/create-component ToolbarBadge shared badge for packages/excalidraw/components/Stats to show current selection mode`
- `/create-component SidebarPromoCard app-only component for excalidraw-app sidebar promo block with light/dark theme support`
- `/create-component WelcomeScreenAction add a new action tile to the existing welcome-screen feature without changing public package exports`
