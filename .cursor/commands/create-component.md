# /create-component

Create a new React component scaffold for this Excalidraw monorepo with implementation, styles, and tests.

## Required input

- `name`: PascalCase component name (example: `ShapeInspectorPanel`)
- `scope`: `excalidraw-app` or `packages/excalidraw`
- `path` (optional): target folder override
- `props` (optional): list of typed props
- `withTest` (optional, default `true`): generate test file

## Command behavior

1. Locate the correct target directory from `scope`:
   - `excalidraw-app/components/`
   - `packages/excalidraw/components/`
2. Create a functional TypeScript React component using hooks-only patterns.
3. Generate a style file next to the component:
   - Prefer existing local style convention in that folder.
   - If no precedent exists, use CSS modules.
4. Generate/update exports (`index.ts`) when needed.
5. If `withTest=true`, create a colocated test with meaningful behavior assertions.
6. Respect project constraints:
   - Do not modify protected files:
     - `packages/excalidraw/scene/renderer.ts`
     - `packages/excalidraw/data/restore.ts`
     - `packages/excalidraw/actions/manager.ts`
     - `packages/excalidraw/types.ts`
   - Follow strict TypeScript types and immutable-first style.
   - Use optional chaining and nullish coalescing where applicable.

## Output contract

Return:

1. Files created/changed with brief rationale per file.
2. Final component API (props interface + usage snippet).
3. Verification commands:

```bash
yarn test:typecheck
yarn test:update
yarn test:app
```

4. If tests fail, propose minimal fixes and apply them.

## Example invocation

`/create-component name=ShapeInspectorPanel scope=excalidraw-app props="selectedCount:number,onClose:()=>void" withTest=true`

