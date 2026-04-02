# AGENTS.md

## Project overview

Excalidraw is an open-source virtual whiteboard: a React **library** (`packages/excalidraw/`, `@excalidraw/excalidraw`) plus a **Vite product shell** (`excalidraw-app/`). This repo is a **Yarn workspaces** monorepo. Use **yarn**, not npm/pnpm.

## Tech stack

React (hooks), strict TypeScript, Vite for the app, esbuild for packages, Vitest / ESLint / Prettier.

## Layout

| Path | Role |
|------|------|
| `packages/excalidraw/` | Editor library |
| `excalidraw-app/` | Web app (routing, hosting, collaboration UI) |
| `packages/*` | Shared: `common`, `element`, `math`, `utils` |
| `examples/` | Integration examples |

## Commands

```bash
yarn start           # Dev server (excalidraw-app)
yarn build           # Production app build
yarn test:typecheck  # TypeScript (all workspaces)
yarn test:app        # Vitest
yarn test:all        # typecheck + ESLint + Prettier + Vitest (non-watch)
yarn test:update     # Refresh snapshots (review diffs before commit)
yarn fix             # Prettier + ESLint --fix
```

Env and local setup: `docs/technical/dev-setup.md` when present.

## Architecture (short)

- **State**: `actionManager.dispatch()` — not Redux/Zustand.
- **Canvas**: `renderScene` / canvas pipeline — not React DOM for drawing.
- **Boundaries**: Product-only code in `excalidraw-app/`; core editor in `packages/excalidraw/`. Prefer public package APIs over deep internals.

Path aliases: `vitest.config.mts` and package `package.json` files.

## Cursor workspace

| Resource | Purpose |
|----------|---------|
| `.cursor/rules/architecture.mdc` | Editor architecture |
| `.cursor/rules/conventions.mdc` | Components, TS, file names (`packages/`) |
| `.cursor/rules/excalidraw-app.mdc` | App shell, Vite, env |
| `.cursor/rules/testing.mdc` | Vitest, snapshots, verify scripts |
| `.cursor/rules/security.mdc` | Secrets, untrusted input |
| `.cursor/rules/do-not-touch.mdc` | Protected core files |
| `.cursor/skills/` | `build-verify`, `codebase-explorer`, `memory-bank-update` |
| `.cursor/commands/` | `review-code`, `create-component` |

## Conventions

- Functional components, **named exports**, props type `ComponentNameProps`.
- Utilities: kebab-case; components: PascalCase.
- No `any` / `@ts-ignore` without strong reason; prefer `import type`.
- Colocate `ComponentName.test.tsx`; full matrix: `.cursor/rules/testing.mdc`.
- Imports and `.excalidraw` data: treat as untrusted — `.cursor/rules/security.mdc`.

## Protected files

Do **not** change without explicit approval, `yarn test:all`, and manual QA (see `.cursor/rules/do-not-touch.mdc`):

- `packages/excalidraw/scene/renderer.ts`
- `packages/excalidraw/data/restore.ts`
- `packages/excalidraw/actions/manager.ts`
- `packages/excalidraw/types.ts`

Scoped changes only; avoid unrelated drive-by refactors.

## Memory bank

After material changes to behavior or how the repo is run, update `docs/memory/` per `docs/memory/README.md` (`activeContext.md`, `progress.md`, `decisionLog.md`, etc.).
