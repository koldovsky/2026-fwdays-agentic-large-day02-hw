---
description: Monorepo architecture rules for Excalidraw
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---

# Architecture Rules

## Monorepo Package Boundaries

- **Never import** across packages using relative paths (e.g., `../../packages/math`). Always use the package alias (`@excalidraw/math`).
- Each package under `packages/` must remain independently buildable and publishable.
- `excalidraw-app/` is the application layer — it may depend on `packages/*` but not vice versa.
- `packages/common/` contains shared utilities; all other packages may import from it. It must NOT import from `packages/excalidraw/` or `packages/element/`.
- `packages/math/` has zero dependencies on other internal packages. Keep it pure.

## Dependency Direction

```
excalidraw-app
  └── packages/excalidraw
        ├── packages/element
        ├── packages/common
        └── packages/math
```

Circular dependencies between packages are forbidden.

## File Organization

- React components live in `packages/excalidraw/components/` or `excalidraw-app/components/`.
- Types shared across packages go into `packages/common/src/types.ts` or the relevant package's `types.ts`.
- Math-specific types live in `packages/math/src/types.ts`. Always use `Point` from there instead of `{ x, y }`.
- Firebase-related code stays in `excalidraw-app/` and must not leak into core packages.

## How to verify

1. Run `yarn build:packages` — must succeed with zero cross-package relative imports.
2. Run `grep -r "../../packages" packages/` — must return empty.
3. Run `grep -r "from.*excalidraw-app" packages/` — must return empty.
