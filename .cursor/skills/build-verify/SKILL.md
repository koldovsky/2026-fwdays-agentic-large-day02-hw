---
name: build-verify
description: Runs yarn build at the repo root after code changes, fixes compilation and type errors without ts-ignore or test hacks (up to 3 rebuild attempts), and reports status with fixes and full output. Also covers full monorepo verification—typecheck, ESLint, Prettier, Vitest, and optional build packages. Use when the user asks to build, verify, check compilation, validate changes, run CI locally, or after edits that might affect compilation.
---

# Build & Verify (Excalidraw monorepo)

## When to use

- After changes that might affect **compilation** or the **production bundle**.
- When the user says **build**, **verify**, **check compilation**, **validate**, **CI locally**, or **before commit**.

## Inputs

- **Changed files** — from `git diff` / `git status` or conversation context (helps scope fixes and whether to run `yarn build:packages`).

## Prerequisites

- **Node** ≥ 18 (root `package.json` `engines`).
- **Yarn 1** (`yarn@1.22.22`); run commands from the **repository root**.

## Safety (non-negotiable)

- Do **not** fix errors by adding `@ts-ignore`, `@ts-expect-error` to paper over types, or blanket `any`.
- Do **not** modify **test files** to fix **build** / **compilation** failures (no deleting tests, weakening assertions, or renaming tests to skip typecheck as a workaround).
- If **remediating `yarn build` failures**: at most **3** fix → rebuild cycles; after that, **stop**, report **FAIL**, paste **full build output**, and summarize what blocked progress.

## Production build loop (`yarn build`)

Use this when the goal is **shipability** or **compilation**, or the user asked specifically to build.

1. From the repo root, run **`yarn build`**.  
   If workspace **packages** under `packages/*` were changed, run **`yarn build:packages`** first when the app build depends on fresh dist output (otherwise root **`yarn build`** is often enough for Vite consuming source).

2. **If build succeeds** → report **PASS**, list relevant **changed files**, and include **full build output** (or the substantive tail if extremely long, with note that it was truncated).

3. **If build fails**:
   - Read the **full** error output; note **file**, **line**, and **error type** (types, missing import, syntax, etc.).
   - Open the file at the error location; fix in **application/library source** per **Safety** above.
   - Re-run **`yarn build`**.
   - Repeat until pass or **3 attempts** exhausted.

## Outputs (always report)

- **Build status:** `PASS` or `FAIL`.
- **Fixes applied** (if any): bullet list of what changed and why.
- **Full build output** for the final `yarn build` run (success or failure).

## Default full verification order

When the user wants **broad QA**, not only the Vite build, run checks **cheap first**:

1. **`yarn test:typecheck`** — root `tsc`.
2. **`yarn test:code`** and **`yarn test:other`** — ESLint and Prettier check.  
   Or **`yarn test:all`** (typecheck + lint + format + `yarn test:app --watch=false`).
3. **`yarn test:app --watch=false`** — full Vitest (optional filter: `yarn test:app --watch=false path/to/file.test.tsx`).
4. **Snapshots (intentional only)** — `yarn test:update`, then re-run tests until green. Do not hand-edit `.snap` files.
5. **`yarn build`** — follow **Production build loop** above (including **Outputs** and **Safety**).

## One-shot “CI-like” check

- **`yarn test:all`** — strong default before commit when the user asks to “run everything.”
- Add **`yarn build`** (and **`yarn build:packages`** when packages changed) when they also want a production compile check.

## Auto-fix (optional, before re-verifying)

- **`yarn fix`** — Prettier write + ESLint fix. Re-run lint/format checks and tests afterward.

## When to use which

| Goal | Command |
|------|---------|
| Compilation / bundle only | `yarn build` (+ **Production build loop**) |
| Fast type sanity | `yarn test:typecheck` |
| Pre-commit / broad QA | `yarn test:all` (+ `yarn build` if requested) |
| One test file | `yarn test:app path/to/file.test.tsx` |
| Snapshots changed on purpose | `yarn test:update` then `yarn test:app --watch=false` |
| Package dist outputs | `yarn build:packages` |
| Coverage | `yarn test:coverage` (`vitest.config.mts`) |

## Failure handling (beyond build)

- **Type errors:** fix at the reported paths; no `@ts-ignore` / lazy `any` (see **Safety**).
- **ESLint / Prettier:** prefer `yarn fix`, then re-run checks.
- **Tests:** follow `.cursor/rules/testing.mdc`; use `render` from `packages/excalidraw/tests/test-utils.ts` for full Excalidraw when applicable.

## Project references

- [AGENTS.md](AGENTS.md) at repo root.  
- Protected modules: [.cursor/rules/do-not-touch.mdc](.cursor/rules/do-not-touch.mdc).

## How to verify this skill was applied

- Commands ran from monorepo root with `yarn`.
- For **build** requests: final **`yarn build`** result reported with **PASS/FAIL**, **fixes list**, and **full output**; **≤ 3** fix cycles unless the user expands the limit.
- For **full verify**: `yarn test:typecheck` and `yarn test:app --watch=false` or **`yarn test:all`** completed when that was in scope; **`yarn build`** when a production check was requested.
