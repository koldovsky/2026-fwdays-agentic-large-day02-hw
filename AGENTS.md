# Agents Documentation

Human and AI contributors use this file as the **entry point** for how to work in this repository. Deeper automation rules live under [`.cursor/rules/`](.cursor/rules/) and [`.cursor/skills/`](.cursor/skills/) (see [Cursor IDE Setup](#cursor-ide-setup)).

## Project Overview

This repository is an **Excalidraw monorepo**: a React/TypeScript whiteboard editor shipped as the **`@excalidraw/excalidraw`** library plus the **`excalidraw-app`** web app and shared internal packages. Work is organized as Yarn workspaces; features in the core editor typically land in `packages/*`, while product-specific behavior may live in `excalidraw-app/` or `examples/`.

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** — Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** — Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** — Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** — Integration examples (Next.js, browser script)

## Tech Stack

**Mandatory stack** (root `package.json`):

- **React** — UI for `excalidraw-app` and `packages/excalidraw`
- **TypeScript** — strict typing across workspaces (`yarn test:typecheck` runs `tsc` at the repo root)
- **Vite** — dev server and production bundling for `excalidraw-app` (`yarn start` / `yarn build` delegate to that package)
- **Yarn workspaces** — monorepo layout (`yarn@1.22.22`; workspaces: `excalidraw-app`, `packages/*`, `examples/*`)
- **Vitest** — unit and integration tests (`yarn test`, `yarn test:app`, `yarn test:update`; config in `vitest.config.mts`)

**Also in use:** esbuild for publishing ESM builds of internal packages (`yarn build:packages` and related scripts), ESLint and Prettier for lint/format (`yarn test:code`, `yarn fix`).

## Conventions

Follow team conventions for components, TypeScript, and file naming. Authoritative detail is in **[`.cursor/rules/conventions.mdc`](.cursor/rules/conventions.mdc)** (functional components + hooks, named exports, colocated tests, strict typing, kebab-case utilities / PascalCase components).

**Quick checks:** `yarn test:typecheck`; `yarn test:code` or `yarn fix` for lint/style; colocate `ComponentName.test.tsx` for non-trivial changes.

## Do-Not-Touch / Constraints

Some paths are **high-risk** for regressions (render pipeline, file format compatibility, action system, core types). Do **not** change them without explicit maintainer approval and full verification.

**Canonical list and verification steps:** **[`.cursor/rules/do-not-touch.mdc`](.cursor/rules/do-not-touch.mdc)** — includes `packages/excalidraw/scene/renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.ts`, `packages/excalidraw/types.ts`, and guidance to run `yarn test:all` plus manual QA when those files change.

## Cursor IDE Setup

Cursor picks up project context from this repo’s **`.cursor/`** directory (version-controlled like any other source).

| Location | Purpose |
| -------- | ------- |
| **[`.cursor/rules/`](.cursor/rules/)** | Rule files (`.mdc`) for architecture, testing, security, conventions, protected files, and element-module guidance — applied or scoped by glob as configured in each file. |
| **[`.cursor/skills/`](.cursor/skills/)** | Optional **skills** (e.g. build verification, codebase exploration, memory-bank updates) for repeatable agent workflows. |

Open those folders when adding or editing automation; keep rules consistent with **this `AGENTS.md`** and with CI commands in **Development Commands** below.

## Versioning & Migration

**Cursor rules and skills** in `.cursor/` are **tracked in git**. Treat changes like normal code: review diffs, avoid breaking glob scopes or frontmatter without intent, and document notable behavior changes in commit messages or PR descriptions.

**Migration placeholder:** If older Cursor config lived only locally or under deprecated paths, move content into `.cursor/rules/` and `.cursor/skills/`, merge duplicates, and delete obsolete copies after a quick smoke test in Cursor. When rule filenames or descriptions change, update cross-links in this file and in any command templates under [`.cursor/commands/`](.cursor/commands/).

## Development Workflow

1. **Package development:** Work in `packages/*` for editor features
2. **App development:** Work in `excalidraw-app/` for app-specific features
3. **Run the app locally:** From the repo root, **`yarn start`** starts the Vite dev server for `excalidraw-app` (default workflow to verify UI changes)
4. **Production build check:** Run **`yarn build`** from the repo root before release-oriented work or when validating that the app still compiles (invokes `excalidraw-app`’s build)
5. **Testing:** Run **`yarn test:update`** before committing (see workspace testing rules in [`.cursor/rules/testing.mdc`](.cursor/rules/testing.mdc))
6. **Type safety:** Run **`yarn test:typecheck`** to verify TypeScript

## Development Commands

```bash
yarn start           # Dev server (excalidraw-app via Vite)
yarn build           # Production build (excalidraw-app)
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

For CI parity, use `yarn test:all` from the repo root when you need the full gate (details in `.cursor/rules/testing.mdc`).

## Architecture Notes

### Package system

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration
- From repo root: **`yarn start`** (Vite dev server for `excalidraw-app`), **`yarn build`** (production build), **`yarn test`** (Vitest; default watch — use `yarn test:app --watch=false` for a single run)

### Core components

- **`packages/excalidraw/components/App.tsx`** — main editor host; wires canvases, pointer handling, and UI around the drawing surface.
- **`packages/excalidraw/actions/`** + **`ActionManager`** (`actions/manager.tsx`) — registered **actions** are the supported path for editor commands; UI triggers **`executeAction`**, not ad-hoc global stores for core behavior.
- **`@excalidraw/element`** — element geometry, scene helpers, and immutable element updates (e.g. **`newElementWith`**); shared with other workspace packages.
- **`packages/excalidraw/data/`** — import/export, restore, library, and related persistence flows; **`packages/excalidraw/scene/`** — scene composition and indexing (render implementation is centralized; see **`.cursor/rules/architecture.mdc`** and **do-not-touch** rules before changing low-level render files).
- **`excalidraw-app/`** — full product shell (routing, deployment, app-specific wiring) on top of the library.

### State management

- **Editor / UI snapshot:** **`AppState`** (and related types in **`packages/excalidraw/types.ts`**) holds view settings, tool selection, zoom, selection, dialogs, and other UI-visible fields.
- **Scene / elements:** elements live in maps / ordered structures derived from the scene; updates should stay **immutable** for elements that participate in the document (see **`newElementWith`** in **`@excalidraw/element`**).
- **Mutations:** prefer **`actionManager.executeAction(...)`** for user-driven changes; this is **not** Redux/Zustand/MobX for the core editor model.
- **Local UI atoms:** scoped **Jotai** usage (**`packages/excalidraw/editor-jotai.ts`**) for some cross-cutting UI state; keep new global state minimal and consistent with nearby patterns.
- **Persistence / rehydration:** loading and saving go through the **data** layer (JSON, storage, collab hooks as applicable)—avoid bypassing restore/validation when round-tripping scenes.

### Rendering

- **Split UI vs canvas:** **React** renders menus, dialogs, and layout; **the whiteboard itself is drawn with the Canvas 2D API**, not SVG/React DOM for shapes (see **`.cursor/rules/architecture.mdc`**).
- **Layered canvases:** e.g. **static** scene paint vs **interactive** overlay (selection, handles, UI affordances) via components under **`components/canvases/`** and **`renderer/`** (`renderStaticScene`, `renderInteractiveScene`, etc.).
- **Invalidation / batching:** renders are driven by app/scene changes (e.g. scene nonces and throttled render paths); components pass **`appState`**, element maps, and scale into the render helpers rather than repainting from arbitrary side effects.
- **Export / preview:** **`scene/export.ts`** and related helpers reuse the same static render pipeline for bitmap export where applicable.

Details and review checks: **`.cursor/rules/architecture.mdc`**.
