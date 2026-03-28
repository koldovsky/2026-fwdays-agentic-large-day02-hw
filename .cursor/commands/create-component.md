# create-component

Scaffold a new React component following Excalidraw project conventions.

## Inputs

Provide the component name (PascalCase) and target directory. Example:

```bash
/create-component MyPanel packages/excalidraw/components/
```

## What to Generate

### Component File — `{ComponentName}.tsx`

```tsx
type {ComponentName}Props = {
  // define props here
};

export const {ComponentName} = (props: {ComponentName}Props) => {
  return <div className="{component-name}">TODO</div>;
};
```

### Styles File — `{ComponentName}.scss`

```scss
.{component-name} {
  // scoped styles
}
```

### Test File — `{ComponentName}.test.tsx`

```tsx
import { render, unmountComponent } from "../../tests/test-utils";
import { Excalidraw } from "../../index";

unmountComponent();

describe("{ComponentName}", () => {
  beforeEach(async () => {
    await render(<Excalidraw />);
  });

  it("should render", async () => {
    // arrange → act → assert
  });
});
```

## Rules

- **Functional component + hooks only** — no class components
- **Named export** — no `export default`
- **Props type**: `{ComponentName}Props` (use `type`, not `interface`)
- **File name**: PascalCase (`MyPanel.tsx`, not `my-panel.tsx`)
- **Type imports**: `import type { X } from "..."`
- Avoid introducing new `any` or `@ts-ignore`
- **SCSS**: use scoped class names matching kebab-case of the component name
- **No new npm packages** without explicit approval

## How to Verify

1. `yarn test:typecheck` — component compiles under strict mode
2. `yarn test:code` — ESLint passes with zero warnings
3. `yarn test:other` — Prettier formatting check
4. `yarn test:app --watch=false -- path/to/{ComponentName}.test.ts[x]` — test passes
