# AGENTS.md

## Project
Excalidraw — open-source collaborative whiteboard
TypeScript monorepo (Yarn workspaces)

## Tech Stack
- TypeScript strict mode, React, Vite, Vitest
- Yarn classic workspaces (monorepo)
- Canvas 2D rendering stack with `@excalidraw/*` packages

## Project Structure
- `excalidraw-app/` — app shell, collaboration, hosting integration
- `packages/excalidraw/` — editor UI, actions, renderer, scene logic
- `packages/element/`, `packages/math/`, `packages/common/`, `packages/utils/` — shared core libraries
- `docs/memory/` — memory bank (tech context, system patterns, decisions)

## Memory bank (read first when unsure)
- `docs/memory/techContext.md` — stack, commands, build/test setup
- `docs/memory/systemPatterns.md` — key architecture patterns (ActionManager, rendering, caching, history)

## Setup
- `yarn` — install dependencies
- `yarn start` — dev server (port 3000)
- `yarn test` — run Vitest
- `yarn build` — production build

## Architecture
- State: custom actionManager (NOT Redux/Zustand)
- Rendering: canvas 2D (NOT React DOM for drawing)
- Packages: excalidraw (main), math, utils

## Constraints
- No new npm deps without approval
- No direct state mutation — use actionManager
- No class components — functional + hooks only
- TypeScript strict — no `any` or `@ts-ignore`

## Protected files
- `packages/excalidraw/scene/Renderer.ts`
- `packages/excalidraw/data/restore.ts`
- `packages/excalidraw/actions/manager.tsx`
- `packages/excalidraw/types.ts`

## Conventions
- Prefer minimal, focused changes over broad refactors
- Keep rule globs narrow and module-specific where possible
- For risky/core paths, require explicit approval before editing