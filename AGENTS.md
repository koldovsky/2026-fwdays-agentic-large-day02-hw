# AGENTS.md

## Project Overview

Excalidraw is an open-source virtual whiteboard for sketching hand-drawn-like diagrams. It runs entirely in the browser, supports real-time collaboration, and uses end-to-end encryption. The core drawing engine renders on HTML Canvas 2D (not React DOM) and is published as the `@excalidraw/excalidraw` npm package for embedding in other applications.

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`packages/element/`** - Element types, mutations, and geometry utilities
- **`packages/math/`** - Pure math library (points, vectors, curves, polygons)
- **`packages/common/`** - Shared constants, branded types, and utilities
- **`packages/utils/`** - Export/import helpers and general utilities
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`examples/`** - Integration examples (NextJS, browser script)

## Tech Stack

- **Language**: TypeScript (strict mode) throughout all packages
- **Runtime**: Browser-only (no Node.js server)
- **UI Framework**: React 18 (functional components + hooks only)
- **Rendering**: HTML Canvas 2D API (not React DOM for drawing)
- **Build**: Vite for the app, esbuild for packages
- **Package Manager**: Yarn workspaces for monorepo management
- **Testing**: Vitest with jsdom environment, `@testing-library/react`
- **Linting/Formatting**: ESLint + Prettier (run via `yarn fix`)

## Key Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
yarn vitest <path>   # Run tests for a specific package/file
```

## Architecture

### State Management

- Custom state via `ActionManager` — NOT Redux/Zustand/MobX
- State updates: `actionManager.dispatch()` ONLY
- State type: `AppState` (`packages/excalidraw/types.ts`)

### Rendering

- Canvas 2D rendering — NOT React DOM for drawing
- Render pipeline: Scene → `renderScene()` → canvas context
- DO NOT use react-konva, fabric.js, pixi.js

### Package System

- Internal packages use path aliases (see `vitest.config.mts`)
- `@excalidraw/math` is a pure, side-effect-free library — no DOM/UI imports allowed
- Dependencies flow inward: app → excalidraw → element → math/common

## Conventions

### Components

- Functional components + hooks ONLY (no class components)
- Props type: `type {ComponentName}Props = { ... }` (use `type`, not `interface`)
- Named exports only (no `export default`)
- Import types: `import type { X } from "..."`

### TypeScript

- Strict mode — no `any`, no `@ts-ignore`
- Prefer `type` over `interface` for simple types
- Use branded types for domain values (`Radians`, `GlobalPoint`, etc.)

### File Naming

- kebab-case for utility files: `element-utils.ts`
- PascalCase for component files: `LayerUI.tsx`
- Tests in `packages/{package}/tests/{feature}.test.ts`

## Do-Not-Touch / Constraints

The following files are protected and MUST NOT be modified without explicit approval. See `.cursor/rules/do-not-touch.mdc` for full details.

| File | Lines | Purpose |
|------|-------|---------|
| `packages/excalidraw/scene/renderer.ts` | 155 | Render pipeline — `class Renderer` orchestrating canvas drawing |
| `packages/excalidraw/data/restore.ts` | 1022 | File format compatibility — `restoreElement()`, `restoreElements()`, `restoreAppState()` |
| `packages/excalidraw/actions/manager.tsx` | 201 | Action system — `class ActionManager`, single dispatcher for all state mutations |
| `packages/excalidraw/types.ts` | 1052 | Core types — `AppState`, `ExcalidrawProps`, `ToolType`, `BinaryFileData`, `LibraryItem` |

Changes to protected files require:

1. Full understanding of downstream dependencies
2. Running complete test suite (`yarn test:update`)
3. Type checking passes (`yarn test:typecheck`)
4. Manual QA verification of affected features

### Additional Constraints

- No new npm packages without explicit approval — check `packages/utils/` first
- No `dangerouslySetInnerHTML` without sanitization
- No `eval()`, `Function()`, or `new Function()` on user-supplied data
- Embedded content (`iframe`, `embeddable`) must enforce allowlisted origins