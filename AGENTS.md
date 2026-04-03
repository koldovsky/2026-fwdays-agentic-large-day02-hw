# AGENTS.md

Cross-tool context for AI assistants and reviewers working on this **Excalidraw monorepo fork** (Yarn workspaces, **not** npm/pnpm at repo root).

**Related agent assets:** [.cursor/rules/](.cursor/rules/) · [.cursor/SKILLS.md](.cursor/SKILLS.md) · [.cursor/commands/](.cursor/commands/) · [A/B rule validation](docs/ab-validation.md) · [MCP notes (no secrets)](docs/day2/mcp.md)

---

## 1. Project Overview

Excalidraw is an **infinite canvas** diagramming tool. This monorepo contains the **core React library** (`@excalidraw/excalidraw`), shared packages (`common`, `element`, `math`, `utils`), the **production web app** (`excalidraw-app/`), and **examples**. Agents should prefer existing editor patterns (actions, scene, canvas) over introducing new global state or rendering stacks.

---

## 2. Tech Stack

| Area | Choice |
|------|--------|
| Language | TypeScript (strict) |
| UI | React 19 |
| App bundling | Vite |
| Package builds | esbuild (packages) |
| Monorepo | Yarn 1 workspaces |
| Tests | Vitest, jsdom/canvas mocks |
| Lint / format | ESLint, Prettier |

---

## 3. Project Structure

| Path | Role |
|------|------|
| `packages/excalidraw/` | Main editor package published as `@excalidraw/excalidraw` |
| `packages/common/`, `packages/element/`, `packages/math/`, `packages/utils/` | Shared internals |
| `excalidraw-app/` | Full app (collab, hosting) |
| `examples/` | Integration examples |
| `docs/memory/` | Memory bank (Day 1-style context); keep in sync after substantive edits |

---

## 4. Key Commands

Run from the **repository root** unless noted.

| Command | Purpose |
|---------|---------|
| `yarn install` / `yarn install --immutable` | Install dependencies |
| `yarn start` | Dev server (via `excalidraw-app`) |
| `yarn build` | Production build (app) |
| `yarn test` | Vitest (watch in dev) |
| `yarn test:typecheck` | `tsc` across the repo |
| `yarn test:code` | ESLint (`--max-warnings=0`) |
| `yarn test:update` | Update snapshots (review diffs before commit) |
| `yarn fix` | Prettier write + ESLint fix |

For a full gate before a large change: `yarn test:all` (typecheck + lint + tests + app tests non-watch).

---

## 5. Architecture

- **State:** Prefer **`actionManager`** and existing `AppState` flows in `packages/excalidraw` — do **not** add Redux, Zustand, MobX, or Jotai for core editor state without explicit maintainer intent.
- **Rendering:** Scene → canvas `renderScene` / `Renderer` pipeline. Do **not** introduce `react-konva`, Fabric.js, or Pixi for core drawing.
- **Protected hotspots:** See **Do-Not-Touch** below and `.cursor/rules/do-not-touch.mdc` for files that are especially sensitive (restore, types, action manager, renderer).

---

## 6. Conventions

- **Components:** Functional components only; **`ComponentNameProps`**; **named exports** (avoid `export default` in new code); colocate **`ComponentName.test.tsx`** when adding behavior.
- **Types:** Prefer `import type`; avoid `any` and casual `@ts-ignore`.
- **Files:** kebab-case utilities, PascalCase component filenames (match surrounding package style).
- **PR workflow:** Run `yarn test:typecheck` and `yarn test:code` on touched areas; use **`yarn test:update`** only when snapshot changes are intentional and reviewed.
- **Automation:** Use slash commands under `.cursor/commands/` (e.g. `/review-code`, `/create-component`) for repeatable reviews and scaffolding.

---

## 7. Do-Not-Touch / Constraints

Do **not** edit these without explicit agreement and full regression awareness (paths relative to `packages/excalidraw/`):

- `scene/Renderer.ts` — render pipeline
- `data/restore.ts` — document restore / format compatibility
- `actions/manager.tsx` — action registration and dispatch
- `types.ts` — core `AppState` and shared types

Broader guardrails (security, math package purity, testing) live in `.cursor/rules/*.mdc`. **New dependencies** need explicit approval; do not commit secrets or real `.env` values (see `security.mdc`).

---

## Memory bank

Persistent narrative context: **`docs/memory/`** — see [docs/memory/README.md](docs/memory/README.md). After substantive changes, follow [.cursor/skills/memory-bank-update/SKILL.md](.cursor/skills/memory-bank-update/SKILL.md) and bump **Last synced** in the README.
