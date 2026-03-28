---
name: excalidraw-monorepo-reference
description: >-
  Довідник монорепозиторію Excalidraw (Fwdays Day 2 HW). Використовуй для орієнтації
  в packages/excalidraw, data-шарі, math/element і структурі excalidraw-app; повний
  дамп коду генеруй локально через Repomix (див. references/files.md).
---

# Довідник коду Excalidraw (monorepo)

Базово згенеровано [Repomix](https://github.com/yamadashy/repomix) (`--skill-generate`). У git збережено **стислу** версію: дерево проєкту, стек і індекс точок входу — без повного вмісту всіх файлів.

## Коли застосовувати

- Потрібно зрозуміти, де лежить логіка сцени, експорту, restore/reconcile або пакетів `math` / `element`.
- Треба оцінити розмір файлів перед редагуванням (див. `references/project-structure.md`).
- Потрібен список залежностей і мов (`references/tech-stack.md`).

## Файли в skill

| Файл | Зміст |
|------|--------|
| `references/summary.md` | Параметри включення/виключення Repomix і статистика |
| `references/project-structure.md` | Дерево каталогів з кількістю рядків |
| `references/files.md` | Індекс точок входу + команда для повної генерації дампу локально |
| `references/tech-stack.md` | Залежності та мови |

## Робочий процес

1. Відкрий `project-structure.md`, знайди модуль за назвою.
2. Читай реальні файли в клоні репозиторію (не покладайся на застарілий дамп).
3. Якщо потрібен один великий searchable-документ — виконай команду з `references/files.md` у корені репозиторію.
