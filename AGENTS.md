# AGENTS.md

## Project Overview

> 📖 Domain glossary & product context: [`docs/product/PRD.md`](docs/product/PRD.md)

Excalidraw is an open-source virtual whiteboard tool for sketching hand-drawn-like diagrams directly in the browser. The core drawing engine is published as the `@excalidraw/excalidraw` React component library (on npm), while `excalidraw.com` is built as a full-featured web app on top of it. The project supports real-time collaboration, end-to-end encrypted rooms, and a rich element/shape system rendered on an HTML5 Canvas.

## Tech Stack

- **UI**: React 18 (functional components + hooks only)
- **Language**: TypeScript (strict mode throughout)
- **Build**: Vite (app), esbuild (packages)
- **Monorepo**: Yarn workspaces
- **Testing**: Vitest + `@testing-library/react`
- **Linting/Formatting**: ESLint + Prettier (`yarn fix`)
- **Collaboration**: Socket.IO + Firebase Firestore/Storage
- **Encryption**: Web Crypto API (AES-GCM, end-to-end)

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** — Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** — Full-featured web application (excalidraw.com) that uses the library
- **`packages/common/`** — Shared utilities (URL helpers, constants, sanitization)
- **`packages/element/`** — Element type definitions, mutation helpers, embeddable logic
- **`packages/math/`** — Geometric math primitives (`Point`, vectors, curves)
- **`packages/utils/`** — Generic utility functions
- **`examples/`** — Integration examples (NextJS, browser script)
- **`excalidraw-app/collab/`** — Real-time collaboration layer (Portal, Collab)
- **`excalidraw-app/data/`** — Firebase, localStorage, import/export logic
- **`firebase-project/`** — Firestore rules, storage rules, indexes

## Key Commands

> 📖 Full dev setup & environment variables: [`docs/technical/dev-setup.md`](docs/technical/dev-setup.md)

```bash
yarn start            # Start the dev server (excalidraw-app)
yarn build            # Production build
yarn test:typecheck   # TypeScript type checking (strict)
yarn test:update      # Run all tests with snapshot updates
yarn test:app         # Run app tests only
yarn fix              # Auto-fix formatting and linting issues
yarn build:packages   # Build all packages with esbuild
```

## Architecture

> 📖 Full architecture details with diagrams: [`docs/technical/architecture.md`](docs/technical/architecture.md)

### State Management

- Custom state via `actionManager` — **NOT** Redux/Zustand/MobX
- State updates only via `actionManager.dispatch()` returning `ActionResult`
- Core state type: `AppState` (`packages/excalidraw/types.ts`)

### Rendering

- HTML5 Canvas 2D rendering — **NOT** React DOM for drawing
- Render pipeline: `Scene` → `renderScene()` → canvas context
- Do **not** use `react-konva`, `fabric.js`, `pixi.js`

### Collaboration & Encryption

- All collab data is encrypted with AES-GCM (128-bit) before leaving the client
- Room key lives exclusively in the URL fragment — never sent to the server
- Outgoing data: `JSON.stringify` → `TextEncoder.encode` → `encryptData` → `_broadcastSocketData()`
- Incoming data: `decryptPayload()` → `restoreElements()` → `reconcileElements()` → `bumpElementVersions()`

### Package System

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration

## Conventions

- **Components**: functional components + hooks only; named exports only (no `export default`)
- **Props**: use `type $NameProps`, not `interface`
- **Imports**: `import type { X }` for type-only imports
- **Files**: kebab-case for utilities (`element-utils.ts`), PascalCase for components (`LayerUI.tsx`)
- **No `any`**, no `@ts-ignore` without a justification comment
- **Tests**: colocated test files (`ComponentName.test.tsx`); use `packages/excalidraw/tests/test-utils.ts` for React renders, not `@testing-library/react` directly
- **CSS**: CSS modules or co-located SCSS (`.scss`) files — no global styles for components
- **PR workflow**: run `yarn test:update` and `yarn test:typecheck` before opening a PR; keep commits focused

## Do-Not-Touch / Constraints

These files must **not** be modified without explicit approval from maintainers:

| File | Reason |
|---|---|
| `packages/excalidraw/scene/renderer.ts` | Core render pipeline — changes break all rendering |
| `packages/excalidraw/data/restore.ts` | File format backwards-compatibility layer |
| `packages/excalidraw/actions/manager.ts` | Action system wiring |
| `packages/excalidraw/types.ts` | Core type definitions shared everywhere |
| `firebase-project/firestore.rules` | Production security rules |
| `firebase-project/storage.rules` | Production security rules |

Before touching any of the above:
1. Understand the full dependency graph
2. Run the complete test suite (`yarn test:update`)
3. Get explicit approval in the PR description