# /review-code

Review staged or recently changed code before committing.

## Usage

```
/review-code [file or git diff]
```

## Steps

1. Run `git diff --staged` (or `git diff HEAD~1` if nothing staged)
2. For each changed file, check:

   **Correctness**
   - No direct element mutation — must use `mutateElement()`
   - No `Point` as `{ x, y }` — must import from `packages/math/src/types.ts`
   - State updates go through `actionManager.executeAction()`, not local state

   **Type safety** (conventions.mdc)
   - No `any`, no `@ts-ignore`
   - `import type` used for type-only imports
   - Props interface named `{ComponentName}Props`

   **Security** (security.mdc)
   - No `dangerouslySetInnerHTML`
   - No `eval()` / `new Function()`
   - No room keys or encryption keys in logs

   **Performance** (performance.mdc — for renderer/scene/element changes)
   - No object allocations inside `renderScene()`
   - No spread-clone of elements in hot paths

   **Protected files** (do-not-touch.mdc)
   - Flag any changes to these exact paths:
     - `packages/excalidraw/scene/Renderer.ts`
     - `packages/excalidraw/data/restore.ts`
     - `packages/excalidraw/actions/manager.tsx`
     - `packages/excalidraw/types.ts`
   - Check with: `git diff --staged --name-only | grep -E "scene/Renderer\.ts|data/restore\.ts|actions/manager\.tsx|excalidraw/types\.ts"`
   - If any match — require full `yarn test:all` and manual QA before proceeding

3. Run `yarn test:typecheck` — must pass with no errors
4. Run `yarn fix` — auto-fix lint and formatting

## Output

- List of issues found (file:line, rule violated, suggestion)
- `PASS` if no issues found
