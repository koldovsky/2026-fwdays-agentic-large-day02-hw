# Create component

Add a **new React component** in this monorepo. Follow this workflow every time; skip steps only when the user already specified them.

## 1. Establish target

- **Library UI** — `packages/excalidraw/components/` (and related `packages/excalidraw/` areas).
- **App-only UI** — `excalidraw-app/`.
- **Shared packages** — other `packages/*` only when the component is truly shared (respect package boundaries; see `AGENTS.md`).

If the user did not say where it lives: infer from feature (e.g. menu → `components/main-menu/`) or ask once for package + folder.

## 2. Naming and file

- **File name**: `PascalCase.tsx` for the component file (e.g. `LayerUI.tsx`), per `.cursor/rules/conventions.mdc`.
- **Component name**: matches the file basename (e.g. `LayerUI`).
- **Props type**: `{ComponentName}Props` (`interface` or `type` — match neighboring files).

## 3. Read before writing

- Open **one or two similar components** in the same directory or feature (hooks, styling, i18n, tests).
- Note how imports use workspace aliases (`@excalidraw/...`) and whether the parent composes children via props or context.

## 4. Implementation rules

| Rule | Source |
|------|--------|
| Functional component + hooks only | `.cursor/rules/conventions.mdc` (do not convert `App.tsx` or introduce class components elsewhere). |
| **Named export** for the new component | Same |
| Strict TypeScript — no `any`, no `@ts-ignore`; use `import type { X } from "..."` for type-only imports | Same |
| Match existing **SCSS/CSS** and **i18n** patterns in the folder | Neighboring files |
| Do **not** edit protected paths from `.cursor/rules/do-not-touch.mdc` unless the user explicitly approved | — |
| State via **`actionManager`** or **Jotai atoms** only — no Redux, Zustand, MobX | `.cursor/rules/architecture.mdc` |
| **No new npm packages** without explicit approval; check `@excalidraw/utils` first | Same |
| Do **not** introduce `react-konva`, `fabric.js`, `pixi.js`, or other rendering libs | Same |
| No `dangerouslySetInnerHTML`, raw `innerHTML`, `eval`, or dynamic `<script>` | `.cursor/rules/security.mdc` |
| Treat user-supplied strings (labels, links, SVG) as **untrusted** — block or normalize risky URL schemes | Same |

## 5. Wire-up

- Import and render (or export) from the **smallest correct parent**: a route, layout, menu, or existing composite — not a broad unrelated refactor.
- If the feature uses a local `index.ts` / barrel, add the export there **only** if that is the established pattern in that folder.

## 6. Tests

- Add colocated `ComponentName.test.tsx` when the component has non-trivial behavior or state, per `.cursor/rules/testing.mdc`.
- For purely presentational wrappers, follow what adjacent components in that folder do.

## 7. Product and scope

- Confirm the component serves a goal in `docs/product/PRD.md` and is not in the “do not spend time on” list in `.cursor/rules/keep-product-focus.mdc`.
- Keep the diff minimal: **no drive-by refactors** outside what is needed to mount and use the component.

## 8. Verify

After implementation:

1. `yarn test:typecheck` — catch TypeScript violations.
2. `yarn fix` — auto-fix lint/format on touched paths.
3. `yarn test` (or `yarn test:app`) — run tests for the touched package.
4. `yarn test:app --watch=false` or `yarn test:all` before commit — pass without rewriting snapshots (see `AGENTS.md` and `.cursor/rules/testing.mdc`). Run `yarn test:update` only if you deliberately changed snapshot-backed UI/output, then re-run a non-updating pass.
5. When the new component mounts `Excalidraw` in tests, use `render` from `packages/excalidraw/tests/test-utils.ts`, not RTL's `render` directly.

## 9. Update Memory Bank

Per `AGENTS.md` and `.cursor/rules/memory-bank.mdc`, update the relevant files in `docs/memory-bank/` to reflect the new component: what it does, where it lives, and any architectural decisions made. At minimum check `activeContext.md` and `progress.md`.

## 10. Output to the user

Summarize: **files created/changed**, **how to use or import** the component, and **commands run** (or that they should run if the session could not).
