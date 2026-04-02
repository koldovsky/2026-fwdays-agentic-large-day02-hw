# AGENTS.md

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Cursor rules (canonical)

Machine-oriented rules live under [`.cursor/rules/`](.cursor/rules/). The following mirrors what agents must follow; prefer the `.mdc` sources for full wording.

### Protected files

Do **not** modify these without **explicit user approval**:

| Path | Reason |
|------|--------|
| `packages/excalidraw/scene/renderer.ts` | Render pipeline |
| `packages/excalidraw/data/restore.ts` | File format compatibility |
| `packages/excalidraw/actions/manager.ts` | Action system |
| `packages/excalidraw/types.ts` | Core types |

If approved: understand dependencies fully, run the **complete** test suite, and do **manual QA**. See [`do-not-touch.mdc`](.cursor/rules/do-not-touch.mdc).

### Destructive actions

Do **not** delete, remove, truncate, or otherwise irreversibly change files or folders without **explicit in-chat confirmation** that names the action and paths (format: `- [ACTION] path/to/item`). Vague replies (“ok”, “go ahead”, untargeted “yes”) are **not** permission. Prefer non-destructive options first (stash, rename, local user action). See [`destructive-actions-confirmation.mdc`](.cursor/rules/destructive-actions-confirmation.mdc).

### No unused code

Remove unused variables, imports, functions, commented-out implementation, unreachable branches, and redundant types/constants. Align with ESLint; run `yarn fix` and `yarn test:typecheck` as appropriate; search the repo before deleting exports. See [`no-unused-code.mdc`](.cursor/rules/no-unused-code.mdc).

### Code conventions (`packages/**/*.ts`, `packages/**/*.tsx`)

- Functional components and hooks only (no class components).
- Props: `{ComponentName}Props`; **named exports** only (no default exports).
- Colocate tests: `ComponentName.test.tsx`.
- TypeScript strict: no `any`, no `@ts-ignore`; prefer `type` for simple shapes; use `import type { … }`.
- Files: kebab-case for utilities (e.g. `element-utils.ts`), PascalCase for components (e.g. `LayerUI.tsx`).

See [`conventions.mdc`](.cursor/rules/conventions.mdc).

### Excalidraw package architecture (`packages/excalidraw/**`)

- State: custom **actionManager** only — not Redux/Zustand/MobX; updates via `actionManager.dispatch()`; state shape is **AppState** (defined in `packages/excalidraw/types.ts` — that file is protected; do not edit it without approval).
- Drawing: **Canvas 2D** via the scene/render pipeline — not React DOM for canvas content; do not introduce react-konva, fabric.js, or pixi.js.
- Dependencies: **no new npm packages** without explicit approval; prefer `packages/utils/` and existing internals before adding helpers.

See [`architecture.mdc`](.cursor/rules/architecture.mdc).

## Development Workflow

1. **Package development**: Work in `packages/*` for editor features.
2. **App development**: Work in `excalidraw-app/` for app-specific features.
3. **Testing**: Run `yarn test:update` before committing (when changes warrant full test runs).
4. **Type safety**: Use `yarn test:typecheck` to verify TypeScript.

## Development Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

## Architecture Notes

### Package system

- Yarn workspaces for monorepo management.
- Internal packages use path aliases (see `vitest.config.mts`).
- Build: esbuild for packages, Vite for the app.
- TypeScript with strict configuration.

### Excalidraw editor (summary)

Editor state and actions flow through **actionManager**; the visible canvas is driven by the **scene → render** path (see protected `renderer.ts` — do not change without approval). Keep new drawing logic consistent with that model and the rules in [`.cursor/rules/architecture.mdc`](.cursor/rules/architecture.mdc).

## Memory Bank

**Relationship to this file:** [`AGENTS.md`](AGENTS.md) stays relatively stable (structure, commands, rules). The **Memory Bank** under [`docs/memory-bank/`](docs/memory-bank/README.md) holds what changed recently, what matters *now*, and repo-specific discoveries so the next session is not limited to chat history.

### Files (current set)

| File | Purpose |
|------|---------|
| [`activeContext.md`](docs/memory-bank/activeContext.md) | Current focus, in-flight work, recent decisions, open questions |
| [`progress.md`](docs/memory-bank/progress.md) | What is done, what is left, known issues, test/CI notes |
| [`techContext.md`](docs/memory-bank/techContext.md) | Commands, paths, tooling or CI quirks, local setup tips not already in AGENTS.md |

You may add more files (e.g. `decisions.md`) if the project needs them; see [`docs/memory-bank/README.md`](docs/memory-bank/README.md).

### For agents — when to read

1. **Before** substantial, ambiguous, or multi-step work, read the memory bank (at minimum **`activeContext.md`** and **`progress.md`** when they have content).
2. Check **`techContext.md`** when debugging, running CI locally, or anything involving non-obvious commands or environment setup.

### For agents — when to update

Update the **relevant** file(s) after any **meaningful** change, in the **same** PR/commit when practical:

- Feature, bugfix, or refactor that affects behavior → `progress.md` and usually `activeContext.md`.
- New or changed conventions, agent rules, or significant **`AGENTS.md`** edits → `activeContext.md` (and `progress.md` if it tracks that work).
- Tooling, dependencies, CI, or local-only workflow discoveries → `techContext.md`.

**Quality bar:** Only record **verified** facts (check the codebase or config). Do not erase manually curated content without explicit user approval. Prefer concise bullets; if a file grows large, summarize and trim rather than duplicating AGENTS.md.

### Optional workflow

If the user asks to sync or refresh the memory bank explicitly, follow [`.cursor/skills/memory-bank-update/SKILL.md`](.cursor/skills/memory-bank-update/SKILL.md), but apply it to **`docs/memory-bank/`** and the files listed above (not generic paths from other templates).
