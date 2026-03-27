# Tech Context

## Stack

- **React** ^17 / ^18 / ^19 + **TypeScript** 5.9 (strict mode)
- **Vite** 5 (build), **Vitest** 3 (tests), **ESLint** + **Prettier** (lint/format)
- **jsdom** (test environment), **vitest-canvas-mock** (canvas), **fake-indexeddb** (IndexedDB)
- Node >=18, Yarn 1.22

## Key Commands

```bash
yarn start              # Dev server
yarn test               # Vitest
yarn test:typecheck     # tsc
yarn test:code          # ESLint
yarn test:coverage      # Coverage report
yarn test:update        # Update snapshots
yarn test:all           # Full CI: typecheck + lint + tests
yarn fix                # Auto-fix lint + formatting (run before commit)
yarn build:packages     # Build library packages
yarn build:app          # Build web app
```

## TypeScript Paths

```json
"@excalidraw/common"      → packages/common/src/index.ts
"@excalidraw/excalidraw"  → packages/excalidraw/index.tsx
"@excalidraw/element"     → packages/element/src/index.ts
"@excalidraw/math"        → packages/math/src/index.ts
"@excalidraw/utils"       → packages/utils/src/index.ts
```
