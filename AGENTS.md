# AGENTS.md

## Project Overview

This repository is the **[Excalidraw](https://github.com/excalidraw/excalidraw)** monorepo: an infinite canvas diagram editor shipped as an npm library (`@excalidraw/excalidraw`) and as the full web app (excalidraw.com). Development splits between shared packages, the editor component library, and the application shell. Use **Yarn** workspaces for installs and scripts (not npm or pnpm for primary workflow).

## Tech Stack

- **UI:** React
- **Language:** TypeScript (strict)
- **App dev server / build:** Vite (`excalidraw-app/`)
- **Library build:** esbuild (`packages/*`)
- **Monorepo:** Yarn workspaces
- **Tests:** Vitest (jsdom), Testing Library, shared helpers under `packages/excalidraw/tests/`

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Key Commands

```bash
yarn build           # Production build (Vite app; run after package/API changes)
yarn test            # Unit tests (Vitest, monorepo root)
yarn start           # Dev server (excalidraw-app)
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

Typical workflow: run `yarn test:update` before committing; use `yarn test:typecheck` when touching types.

## Architecture

- **Package system:** Yarn workspaces; path aliases for internal packages (see `vitest.config.mts`).
- **Build:** esbuild for packages, Vite for the app.
- **Editor state:** Custom action pipeline (`actionManager`) — not Redux/Zustand for core editor state; canvas via 2D rendering pipeline (`Scene` → canvas), not React DOM for drawing.

More detail in `.cursor/rules/architecture.mdc` and `docs/memory/` (MemoryBank) when maintained.

## Conventions

- **Package work:** Prefer `packages/*` for editor features; `excalidraw-app/` for app-only behavior.
- **Tests:** Vitest globals + `vi` for mocks; use project test helpers — see `.cursor/rules/testing.mdc`.
- **Formatting / lint:** `yarn fix` before PRs when applicable.
- **Types:** Keep changes type-safe; run `yarn test:typecheck` after non-trivial edits.

## Do-Not-Touch / Constraints

Do **not** modify these without explicit approval, full dependency understanding, full test run, and (for `restore.ts`) manual import/export QA:

- `packages/excalidraw/scene/Renderer.ts` — render pipeline
- `packages/excalidraw/data/restore.ts` — file format compatibility
- `packages/excalidraw/actions/manager.tsx` — action system
- `packages/excalidraw/types.ts` — core types

See `.cursor/rules/do-not-touch.mdc` for verification steps.

## Development Workflow

1. **Package Development**: Work in `packages/*` for editor features
2. **App Development**: Work in `excalidraw-app/` for app-specific features
3. **Testing**: Always run `yarn test:update` before committing
4. **Type Safety**: Use `yarn test:typecheck` to verify TypeScript

# MemoryBank

## What is MemoryBank

MemoryBank is a set of structured markdown files in `docs/memory/` that preserve project knowledge across sessions. The agent has **no persistent memory between conversations** — these files ARE the memory.

## Files and their purpose

| File | Purpose | Update frequency |
|------|---------|-----------------|
| `projectbrief.md` | Project overview, repo structure, tech stack | Rarely — only on major structural changes |
| `techContext.md` | Versions, commands, configs, CI/CD details | When dependencies or tooling change |
| `systemPatterns.md` | Architecture patterns, module relationships, rendering pipeline | When architectural patterns are added/modified |
| `productContext.md` | UX goals, user scenarios, UI architecture | When product features change |
| `activeContext.md` | Current focus, git state, next steps | **Every session** — this is the working scratchpad |
| `decisionLog.md` | ADRs and key architectural decisions | When a non-trivial decision is made |
| `progress.md` | Task/step completion tracking | When tasks are completed or status changes |

## Update protocol

**On EVERY project change** (new feature, bug fix, refactor, config change, new decision), update the relevant MemoryBank files:

1. **Read `activeContext.md` first** at the start of each session to understand current state
2. **During work** — accumulate changes mentally
3. **After completing a task** — update the relevant files:
   - Changed architecture? → `systemPatterns.md` + `decisionLog.md`
   - Changed dependencies/tooling? → `techContext.md`
   - Changed product features? → `productContext.md`
   - Made a non-trivial decision? → `decisionLog.md` (new ADR entry)
   - Completed a task? → `progress.md`
   - **Always** update `activeContext.md` with current state and next steps

## Rules

- Each file MUST stay under 200 lines — trim old/irrelevant content when approaching the limit
- All facts MUST be verified against source code — never guess
- Use structured format: headings, tables, bullet points
- `activeContext.md` should reflect the truth of `git status` and current work focus
- Decision log entries follow the pattern: Context → Decision → Consequences
- NEVER delete a MemoryBank file — only update its contents
