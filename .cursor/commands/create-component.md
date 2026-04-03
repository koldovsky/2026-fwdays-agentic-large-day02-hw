# /create-component

Scaffold a new React component following Excalidraw conventions.

## Arguments

```
/create-component <ComponentName> [--package <pkg>] [--with-tests]
```

- `<ComponentName>` — PascalCase name for the component (required)
- `--package <pkg>` — target package: `excalidraw` (default) or `app`
- `--with-tests` — also generate a `.test.tsx` file

## What gets created

### For `--package excalidraw` (default)
- `packages/excalidraw/components/<ComponentName>/<ComponentName>.tsx`
- `packages/excalidraw/components/<ComponentName>/<ComponentName>.module.scss`
- Export added to `packages/excalidraw/components/index.ts`

### For `--package app`
- `excalidraw-app/components/<ComponentName>/<ComponentName>.tsx`
- `excalidraw-app/components/<ComponentName>/<ComponentName>.module.scss`

### With `--with-tests`
- `<component-dir>/<ComponentName>.test.tsx`

## Component template

```tsx
import React from "react";
import styles from "./<ComponentName>.module.scss";

interface <ComponentName>Props {
  // define props here
}

export const <ComponentName>: React.FC<<ComponentName>Props> = (props) => {
  return (
    <div className={styles.root}>
      {/* implementation */}
    </div>
  );
};
```

## Test template (with --with-tests)

```tsx
import { render, screen } from "@testing-library/react";
import { <ComponentName> } from "./<ComponentName>";

describe("<ComponentName>", () => {
  it("renders without crashing", () => {
    render(<<ComponentName> />);
    // add assertions
  });
});
```

## Rules enforced

- Functional component with typed props interface
- CSS Modules for styling (no inline styles for static values)
- No class components
- Props interface exported alongside the component
- Test file uses `@testing-library/react` and Vitest globals

## Usage examples

```
/create-component ColorPicker
/create-component ColorPicker --package excalidraw --with-tests
/create-component AppHeader --package app
```
