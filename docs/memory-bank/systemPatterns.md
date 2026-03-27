# System Patterns

## Architecture

- State: `actionManager.dispatch()` → `AppState` (`packages/excalidraw/types.ts`)
- Rendering: `Scene` → `renderScene()` → Canvas 2D context
- Actions: registered via `register({ name, perform, label, trackEvent })`

## Naming

| Entity | Convention | Example |
|---|---|---|
| React component file | PascalCase | `ColorPicker.tsx` |
| Utility / hook file | camelCase | `useOutsideClick.ts` |
| Action file | `action<Feature>.ts[x]` | `actionAlign.tsx` |
| Test file | `<name>.test.ts[x]` | `clipboard.test.ts` |
| Exported function | camelCase | `getDefaultAppState` |
| React hook | `use<Feature>` | `useAppStateValue` |
| Constant | UPPER_SNAKE_CASE | `DEFAULT_EXPORT_PADDING` |
| Type / interface | PascalCase | `ExcalidrawElement` |
| Branded type | `string & { _brand: "X" }` | `SocketId` |

## Import Rules

- Order: builtin → external → internal → parent → sibling → index → object → type
- Type-only: `import type { X } from "..."`
- No barrel imports inside `packages/excalidraw` (no `index.tsx`)
- `jotai` → import only from `editor-jotai` or `app-jotai`

## Element Patterns

- Create via factory: `newElement()`, `newTextElement()`, `newArrowElement()` etc.
- Mutate via: `scene.mutateElement(el, elementsMap, updates)` — never assign directly
- Immutable copy: `newElementWith(el, updates)`
- Type narrowing: always use type guards (`isTextElement`, `isArrowElement`, etc.)

## i18n

- Hook: `const { t } = useI18n()` in components
- Keys: dot-path into `locales/en.json` — `t("labels.paste")`
- New strings: add to `en.json` only; Crowdin handles the rest
- Rich text: use `<Trans>` component

## Protected Files — never modify without explicit approval

- `packages/excalidraw/scene/renderer.ts`
- `packages/excalidraw/data/restore.ts`
- `packages/excalidraw/actions/manager.ts`
- `packages/excalidraw/types.ts`
