---
description: "Scaffold a new React UI component in packages/excalidraw/components/ following project conventions"
---

Create a new Excalidraw UI component named **$COMPONENT_NAME** in `packages/excalidraw/components/`.

## Requirements

Follow the conventions in `.cursor/rules/conventions.mdc` exactly:

1. **File**: `packages/excalidraw/components/$COMPONENT_NAME.tsx` (PascalCase filename)
2. **Props type**: named `$COMPONENT_NAMEProps` using `type`, not `interface`
3. **Component**: functional component, named export only — NO default export
4. **Imports**: use `import type { ... }` for type-only imports
5. **Styles**: if the component needs styles, create a co-located `$COMPONENT_NAME.scss` CSS module
6. **Tests**: create a co-located `$COMPONENT_NAME.test.tsx`; render via `packages/excalidraw/tests/test-utils.ts`, NOT directly from `@testing-library/react`
7. **No `any`**, no `@ts-ignore`

## Component template to follow

Look at `packages/excalidraw/components/TextField.tsx` or `packages/excalidraw/components/FilledButton.tsx` as representative examples of the expected shape.

## After creating the files

- Run `yarn test:typecheck` and fix any TypeScript errors
- Run `yarn fix` to apply formatting
- Confirm the named export is importable from the component file
