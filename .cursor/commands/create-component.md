# create-component

Use this command when adding a new Excalidraw UI component in the core package.

## Goal

Scaffold a component consistent with monorepo conventions and `.cursor/rules/conventions.mdc` + `.cursor/rules/architecture.mdc`.

## Steps

1. **Choose location**
   - Default: `packages/excalidraw/components/<ComponentName>.tsx` (match neighboring feature folders).
2. **Implement**
   - Functional component with hooks only.
   - Define `ComponentNameProps` (or `*Props` consistent with nearby files).
   - **Named export** only for new components (see `.cursor/rules/conventions.mdc`; default exports are legacy in most of `components/`).
   - Avoid introducing Redux/Zustand/MobX/Jotai patterns in `packages/excalidraw/`.
3. **Styles**
   - Follow existing patterns in the folder (SCSS modules, `clsx`, existing design tokens).
4. **Tests**
   - Add colocated `ComponentName.test.tsx` when behavior is non-trivial; mirror patterns from sibling tests (Vitest + Testing Library where used).
5. **Verify**
   - `yarn test:typecheck`
   - Run relevant tests / `yarn test` for the new file.
   - `yarn build` if the change touches exports or build-critical paths.

## Example

User: "`/create-component` — `LayerBadge` showing label + optional count in `packages/excalidraw/components`."

Expected: file path proposal, `LayerBadgeProps`, named export `LayerBadge`, hooks-only implementation, optional `LayerBadge.test.tsx`, verification commands.

## Checklist

- [ ] Props typed (no `any`)
- [ ] No new npm dependency
- [ ] No edits to protected files unless explicitly approved (see `do-not-touch.mdc`)
