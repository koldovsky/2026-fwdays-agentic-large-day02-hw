# AGENTS.md — Excalidraw monorepo

## Project Overview

Excalidraw is a virtual whiteboard for sketching diagrams and hand-drawn notes. This repository is the **open-source monorepo**: the embeddable editor lives in `packages/excalidraw`, shared libraries in `packages/common`, `packages/element`, `packages/math`, and `packages/utils`, and the full web application (hosting, env, build entry) in `excalidraw-app`. Agents should prefer **Yarn** and workspace-aware commands from the repo root.

## Tech Stack

- **Language**: TypeScript across packages and app.
- **UI**: React (functional components, hooks); Vite for bundling and dev.
- **Monorepo**: Yarn **v1** workspaces (`package.json` `workspaces`); do not assume npm or pnpm as the primary workflow.
- **Tests**: Vitest, with jsdom and project helpers under `packages/excalidraw/tests/`.
- **Lint/format**: ESLint (`@excalidraw/eslint-config`), Prettier (`@excalidraw/prettier-config`).
- **Cursor agent rules** (see `.cursor/rules/`): `architecture.mdc`, `conventions.mdc`, `testing.mdc`, `do-not-touch.mdc`, `security.mdc`, and module-scoped `module-excalidraw-package.mdc` (`globs: packages/excalidraw/**`). Each file includes a **How to verify** section for CodeRabbit/workshop checks.

## Project Structure

- **`excalidraw-app/`** — Application shell, HTML entry, production build pipeline for the hosted app.
- **`packages/excalidraw/`** — Core editor: React UI, canvas/scene rendering (`scene/`), data restore/reconcile, tools, wysiwyg text.
- **`packages/element/`** — Element model and related types shared by the editor.
- **`packages/math/`** — Geometry and math utilities (vectors, curves, bounds).
- **`packages/common/`** — Shared constants and utilities across packages.
- **`packages/utils/`** — Generic helpers (export, bounds, etc.).
- **`examples/`** — Embedding examples (e.g. Next.js, script tag).
- **`scripts/`** — Build, release, and tooling scripts at the root.

## Key Commands

Run from the **repository root** unless using `yarn --cwd <path>`.

| Command | Purpose |
|--------|---------|
| `yarn start` | Dev server for the app (via `excalidraw-app`). |
| `yarn build` | Production build of the app. |
| `yarn build:packages` | Build workspace packages in dependency order. |
| `yarn test` / `yarn test:app` | Vitest test runner (watch mode by default). |
| `yarn test:app --watch=false` | Single CI-style test run. |
| `yarn test:all` | Typecheck, ESLint, Prettier check, and Vitest with watch off. |
| `yarn test:typecheck` | `tsc` across the project. |
| `yarn test:code` | ESLint with zero warnings budget. |

## Architecture

- **Layering**: Prefer dependencies that flow **math → element → excalidraw → excalidraw-app**. Avoid importing the app from `packages/*`.
- **Rendering**: Scene composition and viewport logic live under `packages/excalidraw/scene/` (e.g. `Renderer`, scroll/zoom). Keep heavy geometry out of React render where existing code uses scene helpers or workers.
- **State**: Document and UI state are managed through the Excalidraw React tree with **history/undo**; follow existing immutable update patterns instead of ad-hoc global mutation.
- **Data**: Serialized scenes (`.excalidraw`, clipboard, libraries) go through the established **restore/reconcile** paths—changes there affect compatibility and security.

## Conventions

- Match **import style and file layout** of neighboring files in the same package.
- **Naming**: Use domain terms already present (`App`, `scene`, `element`, `restore`). Avoid new abbreviations unless consistent with the file.
- **PR workflow**: Keep changes scoped; run `yarn test:typecheck` and relevant tests before pushing. Prefer package `exports` and public types when exposing APIs.
- **i18n**: Locale files and coverage scripts are sensitive; only change strings when the task requires it.

## Do-Not-Touch / Constraints

- **Generated output**: Do not hand-edit `dist/` or build artifacts; change sources and rebuild.
- **Lockfiles**: Keep **Yarn** as the package manager; do not replace `yarn.lock` with another lockfile without an explicit migration.
- **Published API**: Changing `package.json` `exports` for published packages needs semver and changelog consideration.
- **Vendored/binary pipelines**: WASM/subset tooling under `packages/excalidraw/subset/` and related scripts require a clear regeneration story—avoid drive-by edits.
- **Security-sensitive paths**: Treat restore, SVG export, and pasted/imported content as **untrusted**; do not bypass validation for convenience.
