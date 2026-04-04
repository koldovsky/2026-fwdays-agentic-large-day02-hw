# Tech Stack

## Languages

- Node.js

## Frameworks

- TypeScript

## Package Manager

- yarn

## Dev Dependencies

- @babel/preset-env (7.26.9)
- @excalidraw/eslint-config (1.0.3)
- @excalidraw/prettier-config (1.0.2)
- @types/chai (4.3.0)
- @types/jest (27.4.0)
- @types/lodash.throttle (4.1.7)
- @types/react (19.0.10)
- @types/react-dom (19.0.4)
- @types/socket.io-client (3.0.0)
- @vitejs/plugin-react (3.1.0)
- @vitest/coverage-v8 (3.0.7)
- @vitest/ui (2.0.5)
- chai (4.3.6)
- dotenv (16.0.1)
- eslint-config-prettier (8.5.0)
- eslint-config-react-app (7.0.1)
- eslint-plugin-import (2.31.0)
- eslint-plugin-prettier (3.3.1)
- http-server (14.1.1)
- husky (7.0.4)
- jsdom (22.1.0)
- lint-staged (12.3.7)
- pepjs (0.5.3)
- prettier (2.6.2)
- rewire (6.0.0)
- rimraf (^5.0.0)
- typescript (5.9.3)
- vite (5.0.12)
- vite-plugin-checker (0.7.2)
- vite-plugin-ejs (1.7.0)
- vite-plugin-pwa (0.21.1)
- vite-plugin-svgr (4.2.0)
- vitest (3.0.6)
- vitest-canvas-mock (0.3.3)

## Runtime Dependencies

The monorepo **root** `package.json` keeps **devDependencies** only (tooling shared across workspaces). **Production/runtime** libraries are declared on workspace packages—see the paths below (versions match those manifests as of this reference).

### Web app — `excalidraw-app/package.json`

- **react** (19.0.0), **react-dom** (19.0.0)
- **jotai** (2.11.0)
- **socket.io-client** (4.7.2) — collaboration transport
- **firebase** (11.3.1) — collaboration / sync-related app integration
- Other app runtime deps there include **@sentry/browser**, **idb-keyval**, **i18next-browser-languagedetector**, **@excalidraw/random-username**, **callsites**, **uqr**, **vite-plugin-html** (build-time in app package)

The app imports **`@excalidraw/excalidraw`** and sibling `@excalidraw/*` packages from **workspace source** via Vite/tsconfig aliases (`excalidraw-app/vite.config.mts`, root `tsconfig.json`); it does not list `@excalidraw/excalidraw` as an npm dependency in that file because the library is built and resolved from `packages/excalidraw/`.

### Editor library — `packages/excalidraw/package.json` (`@excalidraw/excalidraw`)

- **roughjs** (4.6.4) — hand-drawn rendering
- **@excalidraw/mermaid-to-excalidraw** (2.2.2) — Mermaid diagram import (uses Mermaid-compatible parsing; the standalone **`mermaid`** npm package is not a direct dependency here)
- **jotai** (2.11.0), **jotai-scope** (0.7.2) — scoped UI/editor atoms (alongside `AppState` / actions)
- **Peer**: **react**, **react-dom** (^17 || ^18 || ^19) — aligned with the app’s React 19.x

### Collaboration / realtime (no separate WebRTC package)

There is **no** dedicated WebRTC npm dependency in this tree (no matches for e.g. `simple-peer` / `peerjs`). Live collaboration in the app is implemented with **socket.io-client**, **firebase**, and browser APIs as wired in `excalidraw-app/` (e.g. collab modules under `excalidraw-app/collab/`).

### Related workspace packages

- **`packages/utils/package.json`** also lists **roughjs** (4.6.4) for shared shape/drawing helpers.

## Configuration Files

- .editorconfig
- .eslintrc.json
- .gitattributes
- .gitignore
- docker-compose.yml
- Dockerfile
- package.json
- tsconfig.json