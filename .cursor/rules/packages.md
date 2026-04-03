---
description: Rules specific to the publishable npm packages under packages/
globs: ["packages/**/*.ts", "packages/**/*.tsx"]
alwaysApply: false
---

# Publishable Packages Rules

These rules apply to all code under `packages/` — the npm packages published from this monorepo.

## Public API Surface

- Every symbol exported from a package's `index.ts` is **public API**. Think before adding exports — they cannot be removed without a major version bump.
- Mark internal helpers with a leading underscore (`_helperFn`) or keep them non-exported.
- Do not export React-internal types (e.g., `Ref`, raw hook return shapes) — wrap them in your own named types.

## Backwards Compatibility

- Do not change function signatures of exported functions in a patch or minor release.
- Adding optional parameters to existing exported functions is allowed in a minor release.
- Removing or renaming exports requires a **major** version bump and an entry in `CHANGELOG.md`.

## Package-Specific Constraints

### `packages/math`
- Zero runtime dependencies — only TypeScript types and pure functions.
- No DOM or React imports. This package must run in Node.js and browser alike.
- All functions must be **pure** (no side effects, no global state).

### `packages/common`
- Shared utilities only. No React component code.
- May use browser APIs if guarded: `if (typeof window !== "undefined")`.

### `packages/element`
- Element mutation functions must accept and return `Readonly<ExcalidrawElement>` to prevent accidental mutation of shared state.
- Do not import from `excalidraw-app/`.

### `packages/excalidraw`
- The main consumer-facing package. All exported components must have corresponding TypeScript types exported alongside them.
- Do not import Firebase, Socket.io, or Sentry here — those are app-layer concerns.

## Build & Exports

- Each package must declare `exports` in `package.json` for proper ESM/CJS dual publishing.
- Run `yarn build:packages` and verify `dist/` contains both `.js` and `.d.ts` files.

## How to verify

1. `yarn build:packages` — must complete without errors.
2. `cd packages/math && node -e "require('./dist/index.js')"` — must not throw.
3. `grep -rn "import.*firebase" packages/excalidraw/src/` — must return empty.
4. `grep -rn "import.*socket" packages/excalidraw/src/` — must return empty.
