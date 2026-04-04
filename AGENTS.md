# AGENTS.md — Excalidraw Project Context

## Project Overview

Excalidraw is an open-source collaborative whiteboard application that produces hand-drawn style diagrams. It is built as a React component library (`@excalidraw/excalidraw`) and a standalone web app (`excalidraw-app/`).

## Technology Stack

- **Language:** TypeScript 5.9 (strict mode)
- **UI Framework:** React 19
- **State Management:** Jotai 2.11 (atomic state)
- **Rendering:** Canvas 2D API + Rough.js 4.6 (hand-drawn aesthetic)
- **Build:** Vite 5.0 (app), ESBuild 0.19 (packages)
- **Testing:** Vitest 3.0, @testing-library/react
- **Package Manager:** Yarn v1 (Classic) with workspaces
- **Linting:** ESLint + Prettier, enforced via Husky pre-commit hooks

## Project Structure

```
excalidraw-app/          # Standalone web app (excalidraw.com)
├── App.tsx              # Main app component (39KB)
├── collab/              # Real-time collaboration (Socket.io)
└── data/                # Local persistence (IndexedDB)

packages/
├── common/              # Shared constants, utilities, types
├── element/             # Element types, transforms, rendering
│   └── src/
│       ├── types.ts     # All element type definitions
│       ├── binding.ts   # Arrow binding system (84KB)
│       ├── store.ts     # Element store with delta tracking (29KB)
│       └── ...
├── excalidraw/          # Core React component library
│   ├── actions/         # 48 action handlers (state change system)
│   ├── components/      # React UI (156 dirs)
│   │   └── App.tsx      # Main component — 407KB, handles all events
│   ├── renderer/        # Canvas rendering engines
│   └── data/            # Serialization, import/export
├── math/                # 2D geometry (vectors, matrices, angles)
└── utils/               # Public export API (JSON, PNG, SVG)
```

## Key Commands

```bash
yarn install             # Install all dependencies
yarn start               # Dev server on port 3000
yarn build               # Production build
yarn test:all            # All checks: tests + types + lint + format
yarn test:app            # Vitest unit/integration tests
yarn test:typecheck      # TypeScript type check
yarn test:code           # ESLint
yarn fix                 # Auto-fix lint + formatting
```

## Architecture Patterns

### Action System
All state changes go through actions in `packages/excalidraw/actions/`. Each action implements `perform()` returning `{ elements, appState }`. Dispatched via `ActionManager`.

### Immutable Elements
Elements are never mutated in place. Use `newElementWith(element, changes)` to create updated copies. This supports delta-based history and collaboration.

### Multi-Canvas Rendering
Four canvas layers: StaticCanvas (final render), InteractiveCanvas (selection UI), NewElementCanvas (active drawing), Background (grid).

### Delta-Based History
Undo/redo uses incremental deltas, not full snapshots. Each delta is invertible. History excludes collaboration metadata.

### Collaboration
Real-time sync via Socket.io with delta broadcasting. Conflict resolution via version/versionNonce. Fractional indexing for z-order in multiplayer.

## Conventions

- Files: `camelCase.ts` for modules, `PascalCase.tsx` for components
- All user-facing strings use `t("key")` for i18n (61+ locales)
- No `any` types without justification
- Run `yarn fix` before committing
- Husky pre-commit hooks enforce lint/format

## Constraints

- **Do not modify** `yarn.lock`, `tsconfig.json`, `.eslintrc.json` without authorization
- **High-risk files** requiring extra care: `App.tsx` (407KB), `store.ts` (29KB), `restore.ts` (31KB), rendering files
- Package dependency direction: `common` ← `math` ← `element` ← `excalidraw` ← `excalidraw-app`
- `packages/common` and `packages/math` must NOT import React
