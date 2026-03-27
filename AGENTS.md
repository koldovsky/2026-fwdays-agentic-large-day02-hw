# Excalidraw — Agent Guide

## Project Overview

Excalidraw is an open-source virtual whiteboard (hand-drawn style) built with React + TypeScript. This is a Yarn monorepo with the following packages:

| Package | Path | Purpose |
|---|---|---|
| `excalidraw-app` | `excalidraw-app/` | Web application |
| `@excalidraw/excalidraw` | `packages/excalidraw/` | Main React component library |
| `@excalidraw/common` | `packages/common/` | Shared utils and constants |
| `@excalidraw/element` | `packages/element/` | Element types and operations |
| `@excalidraw/math` | `packages/math/` | Math utilities |
| `@excalidraw/utils` | `packages/utils/` | General utilities |

## Package Manager

Always use **Yarn** (v1), never npm or pnpm.

## Common Commands

```bash
yarn start                # Dev server
yarn test                 # Run tests (vitest)
yarn test:typecheck       # TypeScript check
yarn test:code            # Lint
yarn test:coverage        # Run tests with coverage report
yarn test:update          # Update snapshots
yarn test:all             # typecheck + lint + tests (full CI check)
yarn fix                  # Auto-fix lint + formatting (run before commit)
yarn build:packages       # Build core library packages
yarn build:app            # Build the app
```

## Architecture

@.agents/rules/architecture.md

## Coding Conventions

@.agents/rules/conventions.md

## Testing

@.agents/rules/testing.md

## Elements

@.agents/rules/elements.md

## Internationalization

@.agents/rules/i18n.md

## Protected Files

@.agents/rules/do-not-touch.md
