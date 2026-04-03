# AGENTS.md — Excalidraw Monorepo

This file provides AI agents (Claude, Cursor, Copilot, etc.) with the context needed to contribute effectively to this codebase.

---

## Project Context

**Excalidraw** is an open-source, virtual hand-drawn style whiteboard. It supports real-time collaboration with end-to-end encryption, export to PNG/SVG/JSON, and is published as an embeddable React component (`@excalidraw/excalidraw`) on npm.

The repository is a **Yarn workspace monorepo** composed of:

| Path | Purpose |
|---|---|
| `excalidraw-app/` | Production web application (deployed to excalidraw.com) |
| `packages/excalidraw/` | Main npm package — the embeddable React component |
| `packages/element/` | Element types, mutations, and rendering logic |
| `packages/common/` | Shared utilities and constants used across packages |
| `packages/math/` | Pure math/geometry utilities with zero dependencies |
| `packages/utils/` | General-purpose helpers |
| `dev-docs/` | Documentation website (Docusaurus) |
| `examples/` | Integration examples (Next.js, script tag) |

---

## Commands

```bash
# Install all workspace dependencies
yarn

# Start the dev server (http://localhost:3000)
yarn start

# Build the web application for production
yarn build:app

# Build all publishable npm packages
yarn build:packages

# Run all checks (typecheck + lint + format + tests)
yarn test:all

# Run unit tests only (Vitest)
yarn test:app

# Run ESLint
yarn test:code

# Run Prettier check
yarn test:other

# Auto-fix lint and formatting
yarn fix

# Type check without building
yarn test:all  # includes tsc --noEmit
```

---

## Architecture

### Dependency Direction

```
excalidraw-app
  └── @excalidraw/excalidraw  (packages/excalidraw)
        ├── @excalidraw/element  (packages/element)
        ├── @excalidraw/common   (packages/common)
        └── @excalidraw/math     (packages/math)
```

- Lower-level packages **must not** import from higher-level ones.
- `excalidraw-app` is the only layer that imports Firebase, Socket.io, and Sentry.
- Cross-package imports **must** use the package alias (`@excalidraw/math`), never relative paths.

### Key Architectural Decisions

- **E2E Encryption:** collaboration data is encrypted client-side before leaving the browser. Encryption key lives in the URL fragment only (never query string or server).
- **State management:** local state via React `useState`; global/shared state via `jotai` atoms.
- **Rendering:** custom canvas renderer — not SVG at runtime. SVG export is a separate code path.
- **Offline support:** PWA with service worker for offline drawing.

---

## Conventions

### TypeScript
- Strict mode enabled. No `any` — use `unknown` and narrow, or define proper types.
- Prefer `const` and `readonly`. Optimize hot paths for CPU, avoid unnecessary allocations.
- Use `?.` and `??` instead of verbose null checks.

### React
- Functional components with hooks only. No class components.
- No conditional hooks. No hooks in loops.
- CSS Modules (`.module.scss`) for styling. No inline styles for static values.

### Naming
| Artifact | Convention |
|---|---|
| Component / Interface / Type | PascalCase |
| Variable / Function / Method | camelCase |
| Module-level Constant | ALL_CAPS |
| CSS module class | camelCase |

### Geometry
- Always use `Point` from `@excalidraw/math` instead of `{ x, y }`.
- Include `packages/math/src/types.ts` context when writing math code.

---

## Testing

- Framework: **Vitest** with jsdom environment.
- Test files co-located with source: `Foo.test.ts` next to `Foo.ts`.
- Test behavior, not implementation. Mock only external I/O (network, Firebase, browser APIs).
- Do not leave `test.only` or `it.only` in committed code.

Run before committing:
```bash
yarn test:app
yarn test:code
yarn test:other
```

---

## Security Constraints

- Never log or expose the E2E encryption key.
- Never use `dangerouslySetInnerHTML` without DOMPurify sanitization.
- Validate schema of all external JSON (imported files, collab messages) before use.
- All client-side env vars must use `import.meta.env.VITE_*`. Never commit secrets.

---

## Files AI Agents Must Not Modify

- `yarn.lock` — managed by Yarn only.
- `.github/workflows/` — CI pipeline, requires maintainer review.
- `firebase-project/firebase.json` and `firestore.indexes.json`.
- `packages/excalidraw/src/data/encryption.ts` — changes break existing shared drawings.
- `packages/excalidraw/CHANGELOG.md` — managed by the release process.

---

## Useful Entry Points

| Task | Start here |
|---|---|
| Add a UI component | `packages/excalidraw/components/` |
| Add a tool / shape | `packages/element/src/` + register in `packages/excalidraw/src/` |
| Change canvas rendering | `packages/excalidraw/src/renderer/` |
| Add a math helper | `packages/math/src/` |
| Change app-level state | `excalidraw-app/src/` + `jotai` atoms |
| Add a collab feature | `excalidraw-app/src/excalidraw-app/collab/` |
| Change i18n strings | `packages/excalidraw/src/locales/` |

---

## PR / Contribution Notes

- Branch naming: `feature/<description>`, `fix/<description>`, `day2/<github-username>`.
- All CI checks must pass: `yarn test:all` and `yarn build:app`.
- Prefer small, focused PRs. Large PRs must have a clear description of intent.
- CodeRabbit may leave automated review comments — address them before requesting human review.
