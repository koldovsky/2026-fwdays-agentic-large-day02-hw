# AGENTS.md

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Development Workflow

1. **Package Development**: Work in `packages/*` for editor features
2. **App Development**: Work in `excalidraw-app/` for app-specific features
3. **Testing**: Before committing, run a **non-updating** pass — prefer **`yarn test:all`** (typecheck, ESLint, Prettier check, Vitest without watch) or at minimum **`yarn test:app --watch=false`**. Use **`yarn test:update`** only when you **intentionally** refresh snapshots; it runs Vitest with `--update` and can mask unintended output drift if used as the default gate.
4. **Type Safety**: Use `yarn test:typecheck` to verify TypeScript

## Development Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:all        # Recommended pre-commit gate (no snapshot writes)
yarn test:app --watch=false  # Vitest only, no watch (same test step as test:all)
yarn test:update     # Intentional snapshot refresh only (Vitest --update, no watch)
yarn fix             # Auto-fix formatting and linting issues
```

## Architecture Notes

### Package System

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration

## Memory Bank

The Memory Bank (`docs/memory-bank/`) is the persistent project context that survives across sessions. Read `docs/memory-bank/README.md` for file descriptions, workflow, and update guidelines.

**Read before working. Update after changing.**

1. At the start of every session — read all files in `docs/memory-bank/` to restore context
2. After every meaningful change — update the relevant memory bank files
