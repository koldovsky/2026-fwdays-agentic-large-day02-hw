# /review-code

Run a structured code review on the **current change set** (staged files, branch diff against `master`/`main`, or files the user specifies) in this **Excalidraw monorepo** (Yarn workspaces, TypeScript, React, Vitest).

## What this command does

- Surfaces **correctness**, **regressions**, **security** (untrusted scene data, SVG/DOM), **performance** on hot paths, and **test gaps**.
- Checks alignment with **package boundaries** (`packages/math`, `element`, `excalidraw`, `excalidraw-app`) and **public `exports`** when library code changes.

## Instructions for the agent

1. Identify scope: ask only if unstaged vs staged vs full branch is ambiguous; otherwise use the user’s implied scope.
2. For each touched area, note **intent** vs **risks** (breaking API, undo/history, restore/reconcile, canvas rendering).
3. Flag **blocking** vs **nit** issues; prefer concrete suggestions and file/line references when helpful.
4. Suggest **commands to validate** (see How to verify): `yarn test:typecheck`, `yarn test:code`, `yarn test:app --watch=false` for relevant paths.
5. Keep the review **actionable** and proportional—no generic “clean code” filler.

## Example usage

- User: “`/review-code`” after editing `packages/excalidraw/scene/Renderer.ts` → review focuses on rendering, tests under `packages/excalidraw/tests/`, and typecheck.
- User: “`/review-code` staged only” → limit to `git diff --staged`.

## How to verify

- Re-run the same `/review-code` after fixes: the review should report **no blocking issues** (or only agreed follow-ups).
- Locally run the suggested checks; **CI-equivalent** gate: `yarn test:all` (or at minimum `yarn test:typecheck && yarn test:code` plus targeted `yarn test:app --watch=false <path>` for changed tests).
