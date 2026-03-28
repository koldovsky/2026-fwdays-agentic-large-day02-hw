# Create Excalidraw Component

Scaffold a new React component following Excalidraw conventions.

## Arguments

- `$ARGUMENTS` — Component name in PascalCase (e.g., `MyWidget`)

## Instructions

Given the component name from `$ARGUMENTS`, create the following files. Replace `{ComponentName}` with the PascalCase name and `{component-kebab}` with its kebab-case version.

### 1. Component File: `packages/excalidraw/components/{ComponentName}.tsx`

```tsx
import clsx from "clsx";
import type React from "react";

import "./{ComponentName}.scss";

export type {ComponentName}Props = {
  className?: string;
  children?: React.ReactNode;
};

export const {ComponentName} = ({
  className,
  children,
}: {ComponentName}Props) => {
  return (
    <div className={clsx("excalidraw-{component-kebab}", className)}>
      {children}
    </div>
  );
};
```

### 2. Style File: `packages/excalidraw/components/{ComponentName}.scss`

```scss
@use "../css/theme" as *;

.excalidraw {
  .excalidraw-{component-kebab} {
    // Component styles here
  }
}
```

### 3. Test File: `packages/excalidraw/components/{ComponentName}.test.tsx`

```tsx
import { render } from "@testing-library/react";

import { {ComponentName} } from "./{ComponentName}";

describe("<{ComponentName} />", () => {
  it("renders without crashing", () => {
    const { container } = render(<{ComponentName} />);
    expect(
      container.querySelector(".excalidraw-{component-kebab}"),
    ).toBeTruthy();
  });
});
```

## Conventions Applied

- Named export only (no default export)
- Props type: `{ComponentName}Props` using `type` keyword
- Type-only import for React: `import type React from "react"`
- SCSS scoped under `.excalidraw` root
- BEM class: `.excalidraw-{component-kebab}`
- Co-located test file with `@testing-library/react`
- Theme import via `@use "../css/theme" as *`

## Post-Creation

After creating the files, run `yarn test:typecheck` to verify TypeScript compilation.
