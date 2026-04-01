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
3. **Testing**: Always run `yarn test:update` before committing
4. **Type Safety**: Use `yarn test:typecheck` to verify TypeScript

## Development Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

## Architecture Notes

### Package System

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration

## Memory Bank

This repo uses the **Memory Bank** pattern under [`docs/memory/`](docs/memory/): curated markdown that captures product context, technical stack, architecture patterns, progress, decisions, and what is “active” right now.

**Agents and contributors:** after **meaningful project changes** (features, refactors, stack/tooling shifts, behavior-changing fixes), **update the relevant files in `docs/memory/` in the same change set** so context stays accurate. Full workflow, file roles, and a post-change checklist are documented in [`docs/memory/README.md`](docs/memory/README.md).

**Quick start:** read `docs/memory/activeContext.md` before deep work; use `docs/memory/README.md` to decide which other files to read or update.

