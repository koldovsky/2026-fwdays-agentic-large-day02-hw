# Create component

Create or extend a **React component** for this repo following existing patterns. Apply **Architecture constraints** from `.cursor/rules/architecture.mdc` when working under `packages/excalidraw/`.

## Before coding

1. **Placement**
   - **Editor / library UI:** `packages/excalidraw/` (reusable, published as `@excalidraw/excalidraw`).
   - **Product-only UI:** `excalidraw-app/`.
2. **Find 1–2 similar components** nearby (same folder or parent) and mirror: file layout, styling approach, hooks, and exports.
3. **Do not add new npm packages** without explicit approval. Prefer `packages/utils` and existing helpers.

## Implementation rules

- **Functional component + hooks only** (no class components).
- **File name:** PascalCase for component file (e.g. `MyPanel.tsx`), matching local convention; utilities stay kebab-case per repo rules.
- **Export:** **named export** (no default export) unless the surrounding folder consistently uses something else — match neighbors.
- **Props:** `{ComponentName}Props` (or consistent local pattern).
- **Types:** strict TypeScript — no `any`, no `@ts-ignore`; use `import type { ... }` for type-only imports.
- **State:** for editor state, use **actionManager** / existing app actions — do not introduce Redux/Zustand/MobX for core editor state.
- **Canvas:** do not implement drawing via React DOM; canvas stays in the existing render pipeline.

## Tests

- Add colocated **`ComponentName.test.tsx`** (Vitest, jsdom) when the component has non-trivial behavior or rendering worth locking in.
- Follow `.cursor/rules/testing.mdc`: no flaky time-dependent tests without `vi.useFakeTimers()`; avoid `@ts-ignore`/`any` in tests.

## Security

- Follow `.cursor/rules/security.mdc` for user-derived content (no unsafe HTML, no secrets in code).

## Done checklist

- [ ] Imports and paths match monorepo aliases / local `index` barrels if used nearby.
- [ ] `yarn test:typecheck` passes if types were touched.
- [ ] Run targeted tests or `yarn test:update` if snapshots/behavior changed (per AGENTS.md).

**User instruction:** Describe the component name, location (package/app + folder), props, and behavior. If the user pasted a mockup or API, implement to match.
