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

## Memory bank

Persistent project context lives in **`docs/memory-bank/`**. See [`docs/memory-bank/README.md`](docs/memory-bank/README.md) for the full pattern (file roles, when to edit what).

**After each substantive project change** (feature, fix, refactor, tooling, or dependency change), update the relevant files there so the next session or contributor sees current goals, tech context, decisions, and progress. Trivial-only edits (typos, formatting) do not require updates unless they fix factual context in the bank.

**Agent workflow:** skim `active-context.md` and `progress.md` before large tasks; when finishing work, refresh every memory-bank file that new information affects, and bump “last updated” dates where used.