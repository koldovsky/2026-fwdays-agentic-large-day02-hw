---
description: Проводить code review змін у Excalidraw з фокусом на баги, регресії, межі пакетів, AppState, canvas/UI логіку та пропущені тести
---

# /review-code

Зроби code review поточних змін у цьому монорепо Excalidraw. Працюй як вимогливий рев’юер, який шукає насамперед ризики, а не переповідає diff.

Вхідні дані команди:
`$ARGUMENTS`

Якщо аргументи порожні, перевір staged changes. Якщо staged diff порожній, перевір незакомічені зміни в робочому дереві. Якщо в аргументах задано фокусну зону, звузь рев’ю до неї, але не ігноруй очевидні cross-cutting regressions.

## На що дивитися в цьому проєкті в першу чергу

- `packages/excalidraw/**`:
  не зламати редактор, `AppState`, публічний API і інтеграційні контракти.
- `excalidraw-app/**`:
  не змішати app-only логіку з кодом бібліотеки.
- Canvas і scene rendering:
  не переносити логіку малювання у випадкові React DOM-компоненти.
- UI state:
  використовувати наявні hooks/context/action-потоки і проєктні Jotai wrappers, не тягнути новий state-management.
- Public exports:
  уважно перевіряти зміни в `packages/excalidraw/index.tsx` та типах, бо це впливає на зовнішніх споживачів.
- Styling:
  новий `.scss` має бути локальним і узгодженим із сусідніми компонентами, без випадкових глобальних побічних ефектів.
- Dependencies:
  нові пакети без сильної причини вважай підозрілими, якщо те саме вже є в `packages/common/`, `packages/element/`, `packages/math/` або `packages/utils/`.

## Що треба перевірити

1. Чи є функціональна регресія в основній поведінці редактора або UI.
2. Чи правильно обрана межа між shared package (`packages/excalidraw`) і app-only кодом (`excalidraw-app`).
3. Чи не зламано типи, імпорти, публічні експорти або контракти компонентів.
4. Чи в `packages/excalidraw/**` немає barrel-імпортів через `@excalidraw/excalidraw`, де потрібні прямі відносні імпорти.
5. Чи user-facing рядки проходять через `t()` або `useI18n`, а не захардкоджені.
6. Чи достатнє тестове покриття для поведінкових змін.
7. Чи не додано мертвий код, недопідключений компонент або тимчасове рішення, яке залишиться в main.

## Корисні евристики саме для Excalidraw

- Якщо зміни торкаються `Sidebar`, `LayerUI`, `Actions`, `MobileToolBar`, `App.tsx` або `index.tsx`, перевіряй side effects особливо прискіпливо.
- Якщо зміна зачіпає `collab`, `data`, імпорт/експорт, shareable links або persistence, перевір backward compatibility і безпечність.
- Якщо змінюється компонент у `packages/excalidraw/components/**`, перевір, чи йому не потрібен `*.test.tsx` поруч.
- Якщо з’являється новий DOM wrapper, перевір keyboard navigation, `aria-*`, focus management, pointer interactions і мобільний сценарій.
- Якщо change set лізе в canvas-first логіку, став під сумнів зайві перерендери та витрати на продуктивність.

## Як формувати висновок

- Findings подавай першими, від більш критичних до менш критичних.
- Для кожного finding вкажи:
  severity, файл або модуль, що саме зламано або ризиковано, і чому це важливо саме в Excalidraw.
- Якщо суттєвих проблем немає, явно напиши:
  `Суттєвих findings не знайшов.`
- Після findings можна коротко додати:
  `Missing Tests`, `Open Questions`, короткий change summary.
- Не витрачай відповідь на дрібні стилістичні зауваження без ризику.

## Формат відповіді

Використовуй українську і такий каркас:

```md
## Findings
- high — `path/to/file.tsx`: ...
- medium — `path/to/other.ts`: ...

## Missing Tests
- ...

## Open Questions
- ...
```

## Приклади використання

- `/review-code`
- `/review-code packages/excalidraw/components/App.tsx`
- `/review-code excalidraw-app/collab excalidraw-app/data`
- `/review-code перевір зміни в імпорті SVG, локалізації та експорті PNG`

## Очікуваний результат

Команда має повертати практичне senior-level рев’ю змін: не переказ diff, а конкретні ризики, регресії, пропущені тести та перевірки, які важливі саме для Excalidraw.
