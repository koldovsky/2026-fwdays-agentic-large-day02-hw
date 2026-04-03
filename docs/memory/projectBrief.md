# Project Brief

## What this project is

- Monorepo for **Excalidraw**: a standalone web app (`excalidraw-app`) and reusable packages (`packages/*`).
- Built with **React**, **TypeScript**, and **Yarn workspaces**.
- Primary goal: interactive whiteboarding/diagramming and an embeddable `@excalidraw/excalidraw` package.

## Why it exists

- Ship a full drawing app and a library other products can embed.
- Keep shared logic in packages while the app handles shell, persistence, and collaboration UX.

## Repository shape

- `excalidraw-app/` — app shell, collaboration wiring, app-level UX.
- `packages/excalidraw/` — core editor and React exports.
- `packages/element/` — element model and geometry.
- `packages/common/`, `packages/math/`, `packages/utils/` — shared utilities.
- `examples/` — integration examples.
- `docs/` — coursework and Memory Bank (`docs/memory/`).

## Operational constraints

- Node: `>=18.0.0` (see root `package.json` `engines`).
- Package manager: `yarn@1.22.22` (see root `packageManager`).

## Related docs

- [Tech Context](./techContext.md)
- [System Patterns](./systemPatterns.md)
- [AGENTS.md](../../AGENTS.md)
- [Day 2 notes](../day2/)
