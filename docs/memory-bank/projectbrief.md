# Project Brief

## What

Excalidraw — open-source virtual whiteboard with hand-drawn style. Built with React + TypeScript as a Yarn monorepo.

## Packages

| Package | Path | Purpose |
|---|---|---|
| `excalidraw-app` | `excalidraw-app/` | Web application |
| `@excalidraw/excalidraw` | `packages/excalidraw/` | Main React component library |
| `@excalidraw/common` | `packages/common/` | Shared utils and constants |
| `@excalidraw/element` | `packages/element/` | Element types and operations |
| `@excalidraw/math` | `packages/math/` | Math utilities |
| `@excalidraw/utils` | `packages/utils/` | General utilities |

## Hard Constraints

- Package manager: **Yarn v1 only** (no npm, no pnpm)
- No new npm packages without explicit approval
- Canvas 2D rendering only — no react-konva, fabric.js, pixi.js
- State via `actionManager.dispatch()` only — no Redux/Zustand/MobX
