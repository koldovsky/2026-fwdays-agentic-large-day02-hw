# AGENTS.md

Instructions for AI coding agents working in this repository.

---

## Project Overview

**Excalidraw** — open-source virtual whiteboard for hand-drawn-style diagrams. This monorepo ships:

1. A **web application** (`excalidraw-app/`) deployed at excalidraw.com
2. A **React component library** (`@excalidraw/excalidraw`) published on npm

Core packages (`common`, `math`, `element`, `excalidraw`) are at `0.18.0`; `@excalidraw/utils` is `0.1.2`. Runtime: React 19, TypeScript 5.9, Vite 5, Vitest 3.

---

## Repository Layout

```
excalidraw-app/          # Standalone app (not published)
  collab/                # Socket.io collaboration (Collab.tsx, Portal.tsx)
  data/                  # Firebase persistence, sharing, encryption
  tests/                 # App-level tests

packages/
  common/                # @excalidraw/common — constants, utilities, Emitter
  math/                  # @excalidraw/math — 2D geometry primitives (Point, vector, curve)
  element/               # @excalidraw/element — Scene, Store, element logic, binding
  excalidraw/            # @excalidraw/excalidraw — React component, actions, rendering
  utils/                 # @excalidraw/utils — standalone export helpers

scripts/                 # Build, release, locale, WASM tooling
```

---

## Dependency Rules

Dependencies flow **inward only** — never import from a package above:

```
excalidraw-app → @excalidraw/excalidraw → @excalidraw/element → @excalidraw/common
                                        ├─────────────────────→ @excalidraw/math
                                        └─────────────────────→ @excalidraw/common
```

`@excalidraw/common` and `@excalidraw/math` are leaf packages with zero cross-deps.

---

## Protected Files

**Do NOT modify** without explicit approval and full test suite verification:

- `packages/excalidraw/scene/Renderer.ts` — render pipeline
- `packages/excalidraw/data/restore.ts` — file format compatibility
- `packages/excalidraw/actions/manager.tsx` — action system
- `packages/excalidraw/types.ts` — core type definitions

---

## Architecture Essentials

### State Management (four layers)

1. **AppState** — React class state in `App` (`packages/excalidraw/components/App.tsx`). Contains active tool, selection, viewport, dialogs, theme, collaborators. Updated via `setState`.
2. **Scene + Store** — `Scene` owns the element list; `Store` tracks structural diffs, emits events for undo and collaboration. Both in `@excalidraw/element`.
3. **ActionManager** — command dispatch. All user commands are `Action` objects with a `perform` function returning `ActionResult`. Registered in `App` constructor.
4. **Jotai atoms** — scoped peripheral UI state only (`editorLangCodeAtom`, `isSidebarDockedAtom`, etc.). Never for scene or history state.

### Rendering Pipeline

Four canvas layers stacked via z-index:

1. **StaticCanvas** — committed elements (rough.js shapes, images, grid)
2. **InteractiveCanvas** — selection handles, snap lines, remote cursors
3. **NewElementCanvas** — in-progress element while drawing
4. **SVGLayer** — laser/lasso/eraser trails

### Key Patterns

- **Element immutability**: always use `mutateElement()` from `@excalidraw/element` — never mutate element objects directly
- **Soft delete**: `isDeleted: true`, elements stay in the array (required for undo + collaboration)
- **Action flow**: `ActionManager.executeAction` → `action.perform()` → `ActionResult` → `App.syncActionResult` → React render → `componentDidUpdate` → `Store.commit`
- **CaptureUpdateAction**: `IMMEDIATELY` (undoable), `EVENTUALLY` (debounced/batched), `NEVER` (not recorded)
- **Tunnel-rat slots**: deeply nested components inject content into `LayerUI` named slots without prop drilling

---

## Code Conventions

- All new code in **TypeScript** with strict mode; avoid introducing new `any` and `@ts-ignore`
- Functional components + hooks (three class components exist by design: `App`, `Collab`, `TopErrorBoundary`)
- Prefer named exports for new modules, but follow existing file-local patterns where default exports are already established
- Props interfaces: `{ComponentName}Props`
- File naming: kebab-case for utilities (`element-utils.ts`), PascalCase for components (`LayerUI.tsx`)
- Import types with `import type { X } from "..."`
- Math coordinates: use `Point` from `@excalidraw/math` — never inline `{ x, y }` objects
- No new npm packages without explicit approval — check `packages/utils/` first

---

## Testing

### Framework

- **Vitest** with `globals: true`, environment `jsdom`
- Canvas mocked via `vitest-canvas-mock`, IndexedDB via `fake-indexeddb/auto`
- Global setup: `setupTests.ts` (root)
- Hook sequence is configured as parallel (`sequence.hooks: "parallel"`)

### File Placement

- Package tests: `packages/<pkg>/tests/` (e.g. `packages/excalidraw/tests/dragCreate.test.tsx`)
- Colocated tests for tightly coupled modules: `Component.test.tsx` next to source
- `.test.tsx` for component tests, `.test.ts` for pure logic

### Test Helpers

Use shared helpers from `packages/excalidraw/tests/`:

- `render`, `fireEvent`, `act`, `unmountComponent` from `test-utils`
- `API.createElement()` for test elements
- `Pointer("mouse")`, `Keyboard`, `UI` from `helpers/ui`
- Access editor state via `window.h` (`h.state`, `h.elements`, `h.app`)

### Test Structure

```typescript
unmountComponent();

beforeEach(() => {
  localStorage.clear();
  reseed(7);
});

describe("feature-name", () => {
  beforeEach(async () => {
    await render(<Excalidraw />);
  });

  it("should <expected behavior> when <condition>", async () => {
    // arrange → act → assert
  });
});
```

### How to Verify

1. Run the specific test: `yarn test:app --watch=false -- <path/to/file.test.tsx>`
2. Run full test suite: `yarn test:app --watch=false`
3. Type check: `yarn test:typecheck`
4. Lint (zero warnings): `yarn test:code`
5. Format check: `yarn test:other`
6. Full CI-equivalent: `yarn test:all`
7. Coverage (if relevant): `yarn test:coverage` — thresholds: 60% lines, 70% branches, 63% functions

---

## Development Setup

| Requirement | Version |
|---|---|
| Node.js | >=18.0.0 (CI uses 20.x) |
| Package manager | Yarn 1.22.22 (Classic) — **not npm or pnpm** |

```bash
yarn install          # Install all workspace dependencies
yarn start            # Dev server (3001 from .env.development, 3000 fallback)
yarn build:packages   # Build packages in dependency order (common → math → element → excalidraw)
yarn build:app        # Production build of excalidraw-app
```

Dev server uses Vite path aliases to workspace `src/` — no package builds needed for local development.

---

## Key Commands Reference

```bash
# Dev
yarn start                          # Vite dev server (3001 by default, 3000 fallback)

# Build
yarn build:packages                 # All packages in order
yarn build:app                      # Production app build

# Test
yarn test:app --watch=false         # All unit tests (CI mode)
yarn test:typecheck                 # TypeScript type check
yarn test:code                      # ESLint (--max-warnings=0)
yarn test:other                     # Prettier format check
yarn test:all                       # All checks combined

# Fix
yarn fix:code                       # ESLint auto-fix
yarn fix:other                      # Prettier auto-fix
yarn fix                            # Both

# Clean
yarn rm:build                       # Remove build artifacts
yarn clean-install                  # Full clean reinstall
```

---

## Dangerous Patterns to Avoid

1. **Do not reorder** `_reconcileElements` steps in `Collab.tsx` — `restoreElements` → `reconcileElements` → `bumpElementVersions` → `setLastBroadcastedOrReceivedSceneVersion` must run in that exact order
2. **Do not swap** `CaptureUpdateAction.EVENTUALLY` and `NEVER` — they have different snapshot advancement behavior that controls undo granularity
3. **Do not remove** the `editingTextElement?.isDeleted` guard in `App.tsx` `componentDidUpdate` — it masks an update ordering bug; removing it corrupts undo history
4. **Do not deduplicate** the double `History` construction in `App` constructor — the second instance is the real one; the first is silently discarded
5. **Do not mutate elements directly** — always use `mutateElement()` from `@excalidraw/element`
