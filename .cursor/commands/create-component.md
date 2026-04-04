# /create-component

Create or extend a **React component** in this repo following **Excalidraw** patterns: TypeScript, existing folder layout, hooks, and tests (Vitest + Testing Library where applicable).

## What this command does

- Scaffolds or implements a component **in the correct package** (usually `packages/excalidraw/` for editor UI; `excalidraw-app/` for app shell only when appropriate).
- Matches **local conventions**: imports, styling approach, accessibility patterns, and how sibling components structure props/state.
- Adds or updates **tests** next to existing suites (`packages/excalidraw/tests/` or colocated `*.test.tsx`).

## Instructions for the agent

1. From the user prompt, extract **component name**, **location** (package/path), and **behavior** (props, events, integration with App/scene if any).
2. **Search** for similar components and mirror structure (files, hooks, memoization, test helpers under `packages/excalidraw/tests/helpers` / `queries`).
3. Prefer **functional components**; reuse shared types from `@excalidraw/element` / `@excalidraw/common` when touching elements—do not duplicate domain types.
4. Add **minimal** public surface: export only what consumers need; respect package `exports` boundaries.
5. Include **tests** that assert behavior (user-visible outcomes), not implementation trivia—use patterns from neighboring tests.

## Example usage

- User: “`/create-component` ConfirmDialog under packages/excalidraw for destructive actions” → new component file + `*.test.tsx` + wire-up only if user asked.
- User: “`/create-component` toolbar button for laser tool” → find existing toolbar patterns, extend consistently, add/extend tests.

## How to verify

- **Typecheck and lint**: `yarn test:typecheck` and `yarn test:code` pass.
- **Tests**: `yarn test:app --watch=false` for the new or updated test file(s).
- **Manual smoke** (when UI-visible): `yarn start`, exercise the new UI path once; no unexpected console errors tied to the component.
