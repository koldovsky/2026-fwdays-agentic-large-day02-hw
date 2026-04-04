# AGENTS.md

## Project Overview

Excalidraw is an open-source, hand-drawn-style virtual whiteboard delivered as **`@excalidraw/excalidraw`** (embeddable React library) and **`excalidraw-app`** (full web app). Goals: fast sketching, collaboration, and embedding for **developers, product/design, educators, and teams**, plus **integrators** who ship the library inside other products. Product intent and audience detail live in `docs/product/PRD.md`.

## Tech Stack

**Node.js ≥ 18** (`package.json` `engines`). **Yarn 1** workspaces (`yarn@1.22.22`) for `excalidraw-app`, `packages/*`, and `examples/*`. **TypeScript** (strict) and **React** (**19.x** in `excalidraw-app/package.json`; `@excalidraw/excalidraw` declares broader peer support). **Vite** drives the app dev/build; package libraries use **esbuild** ESM builds. **Vitest** + **jsdom** (and canvas mocks where needed) for tests. **ESLint** and **Prettier** use shared **`@excalidraw/eslint-config`** and **`@excalidraw/prettier-config`**. Internal packages resolve via workspace and Vitest path aliases (`vitest.config.mts`).

## Conventions

Match style and patterns in neighboring code; avoid drive-by refactors. **Lint/format**: `yarn test:code` (ESLint, max warnings 0), `yarn test:other` (Prettier `--list-different` on configured globs); auto-fix with **`yarn fix`**. **Types**: **`yarn test:typecheck`** (`tsc` at repo root). **Tests**: default pre-push gate is **`yarn test:all`** (typecheck + lint + Prettier + **`yarn test:app --watch=false`**). Use **`yarn test:update`** only to **intentionally** refresh Vitest snapshots — not as routine CI. **Commits**: clear, scoped messages; **`.husky/pre-commit`** keeps **`yarn lint-staged` commented out**, so quality is not enforced by Git hooks unless you enable it — run **`yarn test:all`** (or at minimum typecheck + `yarn test:app --watch=false`) before pushing.

## Do-Not-Touch / Constraints

Do **not** edit these without explicit approval: **`packages/excalidraw/scene/Renderer.ts`** (render pipeline), **`packages/excalidraw/data/restore.ts`** (file/scene restore compat), **`packages/excalidraw/actions/manager.tsx`** (action system), **`packages/excalidraw/types.ts`** (core types). If approved changes touch them: full dependency understanding, **`yarn test:all`**, and manual QA (load/save, core editor). Treat **public embed API**, **scene JSON shape**, and **restore** paths as breaking-change surfaces — pair changes with tests and migration notes. **Build/deploy**: app production build via **`yarn build`** (runs `excalidraw-app` build); container-oriented flow uses **`yarn build:app:docker`**. Match **`engines.node`** in deployment environments.

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Development Workflow

1. **Package Development**: Work in `packages/*` for editor features
2. **App Development**: Work in `excalidraw-app/` for app-specific features
3. **Testing**: Before committing, run a **non-updating** pass — prefer **`yarn test:all`** (typecheck, ESLint, Prettier check, Vitest without watch) or at minimum **`yarn test:app --watch=false`**. Use **`yarn test:update`** only when you **intentionally** refresh snapshots; it runs Vitest with `--update` and can mask unintended output drift if used as the default gate.
4. **Type Safety**: Use `yarn test:typecheck` to verify TypeScript

## Development Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:all        # Recommended pre-commit gate (no snapshot writes)
yarn test:app --watch=false  # Vitest only, no watch (same test step as test:all)
yarn test:update     # Intentional snapshot refresh only (Vitest --update, no watch)
yarn fix             # Auto-fix formatting and linting issues
```

## Memory Bank

The Memory Bank (`docs/memory-bank/`) is the persistent project context that survives across sessions. Read `docs/memory-bank/README.md` for file descriptions, workflow, and update guidelines.

**Read before working. Update after changing.**

1. At the start of every session — read all files in `docs/memory-bank/` to restore context
2. After every meaningful change — update the relevant memory bank files
