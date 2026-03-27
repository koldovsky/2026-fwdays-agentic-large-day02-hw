# /create-component

Create a new Excalidraw React component following repo conventions.

## Inputs
- Component name (PascalCase), for example `LayerUI`
- Target folder under `packages/excalidraw/components/`
- Brief purpose + expected props
- Whether a colocated test is needed (`.test.tsx`)

## Rules (must follow)
- Functional components + hooks only (no class components)
- Named exports only (no default exports)
- Props type: `{ComponentName}Props` (use `type` for simple props)
- Type-only imports must use `import type`
- No `any`, no `@ts-ignore`
- Keep changes minimal and colocated

## Steps
1. Choose the file path (kebab-case) in the target folder:
   - Example: `packages/excalidraw/components/layer-ui/LayerUI.tsx` or `.../LayerUI.tsx` (match local folder conventions)
2. Create the component:
   - Export a named component: `export const {ComponentName} = (...) => { ... }`
   - Define `type {ComponentName}Props = { ... }`
3. Wire styles/tests only if needed:
   - If tests requested, create `{ComponentName}.test.tsx` next to the component
4. Ensure the component integrates with existing state patterns:
   - If it needs AppState/actions, use existing contexts/actionManager patterns (no new global state libs)
5. Run verification (if requested by user or change is non-trivial):
   - `yarn build` and/or `yarn test`

## Output
- Created files list
- краткий usage пример (где импортировать и как использовать)
