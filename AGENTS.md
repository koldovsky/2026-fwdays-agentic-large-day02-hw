# AGENTS.md

## Project
Excalidraw — open-source collaborative whiteboard
TypeScript monorepo (Yarn workspaces)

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
- renderer.ts, restore.ts, manager.ts, types.ts