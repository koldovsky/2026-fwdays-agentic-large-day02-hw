# Tech Context

## Stack

- Language: TypeScript across app and packages.
- UI: React 19 (see root `devDependencies` `@types/react` / project usage).
- App build: Vite (root `devDependencies` includes `vite@5.0.12`).
- Tests: Vitest (`vitest@3.0.6` at root).
- Monorepo: Yarn 1 workspaces (`packageManager`: `yarn@1.22.22`).

## Workspace packages (root `workspaces`)

- `excalidraw-app`
- `packages/*`
- `examples/*`

## Key commands (root `scripts`)

| Script | Purpose |
|--------|---------|
| `yarn start` | Dev server via `excalidraw-app`. |
| `yarn build` | Production build via `excalidraw-app`. |
| `yarn test` | `vitest` (app/tests). |
| `yarn test:update` | Tests with snapshot updates (`--update --watch=false`). |
| `yarn test:typecheck` | `tsc` |
| `yarn test:code` | ESLint |
| `yarn test:all` | typecheck + lint + prettier + app tests (no watch). |
| `yarn fix` | Prettier write + ESLint fix |

Confirm exact behavior in root `package.json` if scripts change.

## Risks for AI agents

- Full monorepo is large; scope searches to relevant packages.
- Prefer Memory Bank + rules for facts instead of guessing dependency versions.

## Related docs

- [Project Brief](./projectBrief.md)
- [System Patterns](./systemPatterns.md)
- [AGENTS.md](../../AGENTS.md)
