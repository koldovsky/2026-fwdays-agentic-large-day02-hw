# Agents Documentation

Human and AI contributors use this file as the **entry point** for how to work in this repository. Deeper automation rules live under [`.cursor/rules/`](.cursor/rules/) and [`.cursor/skills/`](.cursor/skills/) (see [Cursor IDE Setup](#cursor-ide-setup)).

## Project Overview

This repository is an **Excalidraw monorepo**: a React/TypeScript whiteboard editor shipped as the **`@excalidraw/excalidraw`** library plus the **`excalidraw-app`** web app and shared internal packages. Work is organized as Yarn workspaces; features in the core editor typically land in `packages/*`, while product-specific behavior may live in `excalidraw-app/` or `examples/`.

## Tech Stack

- **Language:** TypeScript (strict)
- **UI:** React
- **Package manager:** Yarn 1.x workspaces (`packageManager`: `yarn@1.22.22`)
- **Library build:** esbuild (packages)
- **App dev/build:** Vite
- **Tests:** Vitest (see `vitest.config.mts`)
- **Lint/format:** ESLint, Prettier (shared Excalidraw configs)

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** — Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** — Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** — Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** — Integration examples (Next.js, browser script)

## Conventions

Follow team conventions for components, TypeScript, and file naming. Authoritative detail is in **[`.cursor/rules/conventions.mdc`](.cursor/rules/conventions.mdc)** (functional components + hooks, named exports, colocated tests, strict typing, kebab-case utilities / PascalCase components).

**Quick checks:** `yarn test:typecheck`; `yarn test:code` or `yarn fix` for lint/style; colocate `ComponentName.test.tsx` for non-trivial changes.

## Do-Not-Touch / Constraints

Some paths are **high-risk** for regressions (render pipeline, file format compatibility, action system, core types). Do **not** change them without explicit maintainer approval and full verification.

**Canonical list and verification steps:** **[`.cursor/rules/do-not-touch.mdc`](.cursor/rules/do-not-touch.mdc)** — includes `packages/excalidraw/scene/renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.ts`, `packages/excalidraw/types.ts`, and guidance to run `yarn test:all` plus manual QA when those files change.

## Cursor IDE Setup

Cursor picks up project context from this repo’s **`.cursor/`** directory (version-controlled like any other source).

| Location | Purpose |
| -------- | ------- |
| **[`.cursor/rules/`](.cursor/rules/)** | Rule files (`.mdc`) for architecture, testing, security, conventions, protected files, and element-module guidance — applied or scoped by glob as configured in each file. |
| **[`.cursor/skills/`](.cursor/skills/)** | Optional **skills** (e.g. build verification, codebase exploration, memory-bank updates) for repeatable agent workflows. |

Open those folders when adding or editing automation; keep rules consistent with **this `AGENTS.md`** and with CI commands in **Development Commands** below.

## Versioning & Migration

**Cursor rules and skills** in `.cursor/` are **tracked in git**. Treat changes like normal code: review diffs, avoid breaking glob scopes or frontmatter without intent, and document notable behavior changes in commit messages or PR descriptions.

**Migration placeholder:** If older Cursor config lived only locally or under deprecated paths, move content into `.cursor/rules/` and `.cursor/skills/`, merge duplicates, and delete obsolete copies after a quick smoke test in Cursor. When rule filenames or descriptions change, update cross-links in this file and in any command templates under [`.cursor/commands/`](.cursor/commands/).

## Development Workflow

1. **Package development:** Work in `packages/*` for editor features
2. **App development:** Work in `excalidraw-app/` for app-specific features
3. **Testing:** Run `yarn test:update` before committing (see workspace testing rules in [`.cursor/rules/testing.mdc`](.cursor/rules/testing.mdc))
4. **Type safety:** Use `yarn test:typecheck` to verify TypeScript

## Development Commands

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

For CI parity, use `yarn test:all` from the repo root when you need the full gate (details in `.cursor/rules/testing.mdc`).

## Architecture Notes

### Package system

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration
