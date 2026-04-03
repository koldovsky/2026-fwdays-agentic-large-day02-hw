## Project Overview

Excalidraw is a TypeScript monorepo containing the core drawing library, the production web app, and integration examples.

## Tech Stack

- TypeScript with strict configuration
- React (functional components + hooks)
- Yarn workspaces monorepo
- Vite (app/tooling) and esbuild (package builds)
- Vitest/Jest-style testing workflows via repo scripts

## Project Structure

- `packages/excalidraw/` - Main React component library published as `@excalidraw/excalidraw`
- `excalidraw-app/` - Full-featured web application using the library
- `packages/` - Core internal packages (`common`, `element`, `math`, `utils`)
- `examples/` - Integration examples (e.g. Next.js, browser script)

## Key Commands

```bash
yarn test:typecheck  # Verify TypeScript types
yarn test:update     # Run tests (with snapshot updates)
yarn fix             # Auto-fix formatting/lint issues
```

## Architecture

- Clear separation between reusable editor packages and application-specific code
- Internal packages wired through workspace aliases (see `vitest.config.mts`)
- Package build pipeline uses esbuild; app development/build uses Vite

## Conventions

- Develop editor/library features in `packages/*`
- Develop app-specific behavior in `excalidraw-app/`
- Prefer TypeScript-first, strict typing, and immutable-friendly patterns
- Validate changes with `yarn test:typecheck` and `yarn test:update` before commit

## Do-Not-Touch / Constraints

Protected files in `packages/excalidraw/**` require explicit approval before modification:

- `packages/excalidraw/scene/renderer.ts` (render pipeline)
- `packages/excalidraw/data/restore.ts` (file format compatibility)
- `packages/excalidraw/actions/manager.ts` (action system)
- `packages/excalidraw/types.ts` (core types)

If changes to protected files are approved, require:

1. Full dependency impact understanding
2. Complete test suite execution
3. Manual QA verification
