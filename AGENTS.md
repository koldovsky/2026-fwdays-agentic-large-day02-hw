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

## Testing

- **Framework**: Vitest 3.0.6 with jsdom environment
- **Run tests**: `yarn test:app` (watch mode) or `yarn test:app --watch=false`
- **Update snapshots**: `yarn test:update`
- **Type checking**: `yarn test:typecheck`
- **Linting**: `yarn test:code` (ESLint with zero-warning policy)
- **Coverage thresholds**: lines 60%, branches 70%, functions 63%, statements 60%
- **Test helpers**: `packages/excalidraw/tests/helpers/` (api.ts, ui.ts, mocks.ts)
- **Custom render**: `packages/excalidraw/tests/test-utils.ts`

## Code Conventions

- Functional components + hooks only (no class components)
- TypeScript strict mode — no `any`, no `@ts-ignore`
- Named exports only (no default exports)
- Type imports: `import type { X } from "..."`
- File naming: kebab-case for utilities, PascalCase for components
- Props type naming: `{ComponentName}Props`

## Security Guidelines

- URLs must be sanitized via `@excalidraw/common` (`normalizeLink`, `toValidURL`)
- No `innerHTML`, `dangerouslySetInnerHTML`, `eval()`, or `new Function()`
- Only `packages/common/src/url.ts` may import `@braintree/sanitize-url` directly
- Validate all external data (clipboard, postMessage, file imports)

## File Organization

- `packages/excalidraw/` — Main library (published as `@excalidraw/excalidraw`)
- `packages/common/` — Shared utilities (`@excalidraw/common`)
- `packages/element/` — Element logic (`@excalidraw/element`)
- `packages/math/` — Math utilities (`@excalidraw/math`)
- `packages/utils/` — Public utility helpers (`@excalidraw/utils`)
- `excalidraw-app/` — Web application (excalidraw.com)
- `examples/` — Integration examples
- Components: `packages/excalidraw/components/`
- Actions: `packages/excalidraw/actions/`
- Tests: co-located or in `tests/` directories within packages
- Styles: co-located `.scss` files with components

## State Management

- Jotai via `packages/excalidraw/editor-jotai.ts` — never import from `"jotai"` directly
- Two store boundaries: `editor-jotai` (editor internals), `app-jotai` (host app)
- Action-based state updates via `actionManager.dispatch()`
- Core state type: `AppState` in `packages/excalidraw/types.ts`

## Import Rules

- No barrel imports inside `packages/excalidraw/`
- Cross-package imports use `@excalidraw/*` aliases
- Import order enforced by ESLint: builtin → external → @excalidraw → internal → types
- Type-only imports: `import type { X } from "..."`

## Cursor Rules & Commands

- **Rules** (`.cursor/rules/`): conventions, do-not-touch, excalidraw-architecture, security, testing, state-management, styling
- **Commands** (`.cursor/commands/`): `/review-code`, `/create-component`

# Memory Bank
More details in [Memory Bank](./docs/memory/)