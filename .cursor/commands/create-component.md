# /create-component

Create a new Excalidraw UI component following project conventions.

## Usage

```
/create-component <ComponentName> [description]
```

## Steps

1. Create `packages/excalidraw/components/<ComponentName>.tsx`:
   - Functional component with hooks only
   - Named export: `export const <ComponentName>`
   - Props interface: `interface <ComponentName>Props`
   - `import type` for all type-only imports
   - No `any`, no `@ts-ignore`
   - No new npm packages — check `packages/utils/` first

2. Create colocated test `packages/excalidraw/components/<ComponentName>.test.tsx`:
   - Use Vitest (`vi.fn()`, not Jest globals)
   - Test behavior, not implementation
   - Mock only external I/O — never internal Excalidraw modules

3. If the component reads state — accept it via props from `AppState`, not local `useState`

4. Run `yarn test:app --watch=false` and `yarn test:typecheck` — both must pass with no errors

## Output

- `packages/excalidraw/components/<ComponentName>.tsx`
- `packages/excalidraw/components/<ComponentName>.test.tsx`
