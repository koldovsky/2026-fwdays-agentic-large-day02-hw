# Індекс файлів (стисла версія для git)

Повний об’єднаний дамп Repomix (`## File: path` для всіх `.ts`/`.tsx`) занадто великий для збереження в репозиторії. Після генерації skill його можна відтворити локально:

```bash
npx repomix --skill-generate excalidraw-monorepo-reference \
  --skill-output .cursor/skills/excalidraw-monorepo-reference -f \
  --include "packages/**/*.ts,packages/**/*.tsx,excalidraw-app/**/*.ts,excalidraw-app/**/*.tsx,AGENTS.md,package.json" \
  -i "**/subset/**,**/fonts/Xiaolai/**,**/*.snap"
```

У звичайній роботі читай джерела напряму в робочому дереві. Нижче — точки входу для типових задач.

## Ключові шляхи

| Область | Файли |
|--------|--------|
| Головний UI / сцена | `packages/excalidraw/components/App.tsx` |
| Експорт / SVG | `packages/excalidraw/scene/export.ts`, `packages/excalidraw/renderer/staticSvgScene.ts` |
| Дані сцени | `packages/excalidraw/data/restore.ts`, `packages/excalidraw/data/reconcile.ts` |
| Математика | `packages/math/src/index.ts` та сусідні модулі |
| Елементи | `packages/element/src/` |
| Застосунок | `excalidraw-app/` (Vite, точка входу) |
| Тести (приклад) | `packages/excalidraw/tests/helpers/`, `packages/excalidraw/tests/*.test.tsx` |

## Як шукати патерн у репозиторії

Використовуй пошук по проєкту за іменем символу або шляхом модуля; `references/project-structure.md` у цьому skill дає дерево з кількістю рядків для оцінки розміру файлів.
