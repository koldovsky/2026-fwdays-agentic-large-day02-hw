# AGENTS.md

## Project Overview

Excalidraw is an open-source virtual whiteboard for sketching hand-drawn-like diagrams. It supports real-time collaboration, end-to-end encrypted sharing, and an embeddable React component library (`@excalidraw/excalidraw`). The codebase is a monorepo combining the core library, the production web app, and shared utility packages.

## Tech Stack

| Layer | Technology |
|---|---|
| Language | TypeScript (strict mode) |
| UI | React 18 (functional components + hooks only) |
| Build tool | Vite |
| Package manager | Yarn 1.22.22 (workspaces monorepo) |
| Testing | Vitest 3 + jsdom + vitest-canvas-mock |
| Linting | ESLint + Prettier (enforced via Husky pre-commit) |
| Rendering | Canvas 2D API (no React DOM for drawing) |
| Collab | WebSocket (Socket.io) + Firebase Firestore |
| State | React class state + Jotai atoms (app layer) |

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

```
.
├── excalidraw-app/        # Production web app (collab, auth, Firebase)
│   ├── collab/            # WebSocket real-time sync (Socket.io)
│   ├── components/        # App-level React components
│   └── data/              # LocalData, Firebase persistence
│
├── packages/
│   ├── excalidraw/        # @excalidraw/excalidraw — core library (v0.18.0)
│   ├── element/           # @excalidraw/element — element types & utils
│   ├── common/            # @excalidraw/common — shared constants/utils
│   └── math/              # @excalidraw/math — Point, Vector, Radians
│
├── examples/              # Integration examples (Next.js, browser script)
└── .cursor/rules/         # AI coding rules (architecture, conventions, testing)
```

## Development Commands

```bash
# Dev server
yarn start                  # port 3000 (or VITE_APP_PORT)

# Build
yarn build                  # full build
yarn build:packages         # all packages
yarn build:excalidraw       # library only
yarn build:app              # web app only

# Testing
yarn test                   # vitest
yarn test:update            # update snapshots for app tests (vitest) — use when snapshots changed
yarn test:typecheck         # tsc type check
yarn test:all               # typecheck + lint + prettier + vitest
yarn test:coverage          # with coverage report

# Fix
yarn fix                    # prettier + eslint auto-fix
```

## Architecture

### State Management (3 layers)

1. **React class state** (`App.tsx` — `this.state: AppState`) — UI and interaction state: tools, selection, viewport, styles, dialogs
2. **Instance fields** — not in React state, no re-render on change:
   - `scene` — canonical elements array
   - `actionManager` — all user commands (use `actionManager.executeAction()` for all state mutations)
   - `store` + `history` — incremental deltas for undo/redo
   - `renderer` — Canvas 2D rendering
3. **Jotai atoms** — app-layer features: collab, persistence, language (`editorJotaiStore` / `appJotaiStore`)

### Data Flow

```
User interaction → Tool handler (App.tsx)
  → newElement() / mutateElement()
    → ActionManager.executeAction()
      → ActionResult { elements, appState }
        → setState() + store.push()
          → componentDidUpdate → store.commit()
            → onChangeEmitter.trigger()
              ├→ props.onChange()       (consumer callback)
              ├→ LocalData.save()       (IndexedDB)
              ├→ Collab.syncElements()  (WebSocket)
              └→ Firebase.save()
```

### Key Patterns

| Pattern | Where | How |
|---------|-------|-----|
| Command/Action | `actions/` (48 files) | All user interactions → `ActionManager.executeAction()` |
| Immutable updates | `packages/element/` | `mutateElement()` returns new object, increments `version` |
| Observer/Emitter | `App.tsx` | `onChangeEmitter`, `onPointerDownEmitter`, `onScrollChangeEmitter` |
| Fractional Indexing | element `.index` | Stable ordering in multiplayer (no integer conflicts) |
| Incremental deltas | `Store` + `History` | Undo/redo stores diffs, not full snapshots |

### Rendering

- **Canvas 2D only** — NOT React DOM for drawing
- Two canvas layers: `StaticCanvas` (Rough.js background) + `InteractiveCanvas` (pointer layer)
- Render pipeline: `Scene` → `renderScene()` → canvas context
- DO NOT use react-konva, fabric.js, or pixi.js

## Constraints

- **No new npm packages** without explicit approval — check `packages/utils/` first
- **No Redux/Zustand/MobX** — state goes through `actionManager`
- **No `any`**, no `@ts-ignore` — TypeScript strict mode throughout
- **Protected files** — never modify without full test suite + manual QA:
  - `packages/excalidraw/scene/Renderer.ts`
  - `packages/excalidraw/data/restore.ts`
  - `packages/excalidraw/actions/manager.tsx`
  - `packages/excalidraw/types.ts`

## Public API

Exposed via `ExcalidrawImperativeAPI` through `props.onExcalidrawAPI`:

```typescript
api.updateScene(sceneData)
api.getSceneElements()
api.getAppState()
api.onChange((elements, appState, files) => {})
api.setActiveTool(tool)
api.resetScene()
```

## Code Conventions

- Functional components + hooks only (no class components in new code)
- Named exports only (no default exports)
- Always use `Point` type from `packages/math/src/types.ts` (not `{ x, y }`)
- `import type { X }` for type-only imports
- File naming: `kebab-case.ts` for utilities, `PascalCase.tsx` for components
- After changes: run `yarn test:app` and fix reported issues
