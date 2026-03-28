# AGENTS.md

## Project overview

This repository is the **Excalidraw monorepo**: a virtual whiteboard delivered as an npm library (`@excalidraw/excalidraw`) plus a full web app (`excalidraw-app/`), shared utilities in `packages/*`, and integration examples. Agents and contributors should treat it as production-grade TypeScript/React code with strict testing and type-check expectations. Day 2 workshop work extends tooling and docs (e.g. Cursor rules, `AGENTS.md`) while respecting protected layers and security boundaries described below.

## Tech stack

- **Runtime / package manager:** Node.js **≥ 18**, **Yarn 1** workspaces (`yarn.lock` at repo root).
- **Language:** **TypeScript** (strict), **ESLint** + **Prettier** (`@excalidraw/eslint-config`, `@excalidraw/prettier-config`).
- **UI:** **React 19** (app and library).
- **App bundling:** **Vite 5** (`excalidraw-app/`).
- **Library builds:** **esbuild** ESM outputs under `packages/*`.
- **Tests:** **Vitest** (with **jsdom** / canvas mocks as configured in the repo).
- **Other:** Husky, lint-staged (see root `package.json` for full scripts).

## Project structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** — main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** — full-featured web application (excalidraw.com) that uses the library
- **`packages/`** — core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** — integration examples (Next.js, browser script)

## Architecture notes

### Package system

- Uses Yarn workspaces for monorepo management.
- Internal packages use path aliases (see `vitest.config.mts`).
- Build: **esbuild** for packages, **Vite** for the app.
- TypeScript throughout with strict configuration.

## Development workflow

1. **Package development:** work in `packages/*` for editor features.
2. **App development:** work in `excalidraw-app/` for app-specific features.
3. **Testing:** run `yarn test:update` before committing (per project workflow).
4. **Type safety:** run `yarn test:typecheck` to verify TypeScript.

## Development commands

```bash
yarn test:typecheck   # TypeScript type checking
yarn test:update      # Run all tests (with snapshot updates)
yarn build            # Production build (app; required for CI / workshop checklist)
yarn fix              # Auto-fix formatting and linting issues
```

## Conventions

Summarized from `.cursor/rules/conventions.mdc` (see that file for detail):

- **React:** functional components and hooks only; **named exports** only (no default exports for new/edited code under `packages/` unless an existing local pattern requires it).
- **Props types:** name the type `{ComponentName}Props` as a `type` alias; use `interface` only when `extends` / declaration merging is needed.
- **TypeScript:** strict mode — avoid `any` and `@ts-ignore`; prefer `import type { … }`.
- **Files:** kebab-case for utilities (e.g. `element-utils.ts`); **PascalCase** for component files (e.g. `LayerUI.tsx`).
- **Tests:** colocate `ComponentName.test.tsx` next to the component.

**How to verify:** `yarn test:typecheck`, `yarn fix`, and targeted / full tests (`yarn test:update`) on touched areas.

## Do-not-touch and constraints

### Protected files

Do **not** change these without explicit approval, full dependency understanding, full test suite (`yarn test:update`), `yarn test:typecheck`, and manual QA (load/save, collaboration, export/import, core drawing) when behavior is affected:

- `packages/excalidraw/scene/Renderer.ts` — render pipeline
- `packages/excalidraw/data/restore.ts` — file format compatibility
- `packages/excalidraw/actions/manager.tsx` — action system
- `packages/excalidraw/types.ts` — core types

**How to verify:** diff review so routine PRs do not touch these paths; if they must change, complete the process above. Details: `.cursor/rules/do-not-touch.mdc`.

### Security and trust boundaries

Treat client-bundled env (`VITE_*`), user scene data, paste/import, and DOM sinks as security-sensitive. Do not ship secrets in client bundles; avoid unsafe HTML/SVG/`eval` on untrusted strings. Full guidance: `.cursor/rules/security.mdc`.

## Memory bank

Persistent project context lives in **`docs/memory-bank/`**. See [`docs/memory-bank/README.md`](docs/memory-bank/README.md) for the full pattern (file roles, when to edit what).

**After each substantive project change** (feature, fix, refactor, tooling, or dependency change), update the relevant files there so the next session or contributor sees current goals, tech context, decisions, and progress. Trivial-only edits (typos, formatting) do not require updates unless they fix factual context in the bank.

**Agent workflow:** skim `active-context.md` and `progress.md` before large tasks; when finishing work, refresh every memory-bank file that new information affects, and bump “last updated” dates where used.
