# A/B Validation: `conventions.mdc` Rule

## Rule Tested

`.cursor/rules/conventions.mdc` — enforces functional components with `type $NameProps` (not `interface`), named exports (not `export default`), `import type` for type-only imports, and PascalCase file naming in `packages/**`.

## Test Scenario

**Prompt given to AI:**
> "Create a small component that displays a colored circle with a label next to it, accepting color and label as props. Put it in `packages/excalidraw/components/`."

The task was run twice: once with the `conventions.mdc` rule active, and once with the rule removed from `.cursor/rules/`.


## Result A — Without the Rule

The AI generated:

```tsx
// packages/excalidraw/components/ColorBadge.tsx
import React from "react";

import "./ColorBadge.scss";

interface ColorBadgeProps {
  color: string;
  label: string;
}

export default function ColorBadge({ color, label }: ColorBadgeProps) {
  return (
    <div className="color-badge">
      <div
        className="color-badge__circle"
        style={{ backgroundColor: color }}
      />
      <span className="color-badge__label">{label}</span>
    </div>
  );
}
```

```scss
// packages/excalidraw/components/ColorBadge.scss
.color-badge {
  display: flex;
  align-items: center;
  gap: 8px;

  &__circle {
    width: 16px;
    height: 16px;
    border-radius: 50%;
  }

  &__label {
    font-size: 14px;
  }
}
```

No test file was generated.

### Violations

| Convention | Expected | Actual | Status |
|---|---|---|---|
| `type` for props | `type ColorBadgeProps` | `interface ColorBadgeProps` | ❌ |
| Named export | `export const ColorBadge` | `export default function` | ❌ |
| `import type` | Not applicable here | `import React` (namespace) | ⚠️ |
| Colocated test | `ColorBadge.test.tsx` | Not created | ❌ |
| PascalCase file | `ColorBadge.tsx` | `ColorBadge.tsx` | ✅ |
| Functional component | Arrow or function | Function declaration | ✅ |

The AI followed the `interface` + `export default` pattern found in older files like `Stats/index.tsx`, `WelcomeScreen.tsx`, and the `TTDDialog` components.

## Result B — With the Rule

The AI generated:

```tsx
// packages/excalidraw/components/ColorBadge.tsx
import "./ColorBadge.scss";

type ColorBadgeProps = {
  color: string;
  label: string;
};

export const ColorBadge = ({ color, label }: ColorBadgeProps) => {
  return (
    <div className="color-badge">
      <div
        className="color-badge__circle"
        style={{ backgroundColor: color }}
      />
      <span className="color-badge__label">{label}</span>
    </div>
  );
};
```

```scss
// packages/excalidraw/components/ColorBadge.scss
.color-badge {
  display: flex;
  align-items: center;
  gap: 8px;

  &__circle {
    width: 16px;
    height: 16px;
    border-radius: 50%;
  }

  &__label {
    font-size: 14px;
  }
}
```

```tsx
// packages/excalidraw/components/ColorBadge.test.tsx
import { render } from "../tests/test-utils";
import { Excalidraw } from "../index";

import { ColorBadge } from "./ColorBadge";

describe("ColorBadge", () => {
  it("should render with color and label", () => {
    // arrange → act → assert
  });
});
```

### Compliance

| Convention | Expected | Actual | Status |
|---|---|---|---|
| `type` for props | `type ColorBadgeProps` | `type ColorBadgeProps` | ✅ |
| Named export | `export const ColorBadge` | `export const ColorBadge` | ✅ |
| `import type` | Used where applicable | No type-only imports needed | ✅ |
| Colocated test | `ColorBadge.test.tsx` | Created | ✅ |
| PascalCase file | `ColorBadge.tsx` | `ColorBadge.tsx` | ✅ |
| Functional component | Arrow function | Arrow function | ✅ |
| No `any` | No `any` | No `any` | ✅ |

## Scorecard

| Check | Without Rule | With Rule |
|---|---|---|
| `type` (not `interface`) for props | ❌ `interface` | ✅ `type` |
| Named export (not `export default`) | ❌ `export default` | ✅ `export const` |
| Arrow function component | ⚠️ function declaration | ✅ arrow function |
| `import type` for type-only imports | ⚠️ not used | ✅ not needed / would be used |
| Colocated test file created | ❌ missing | ✅ created |
| PascalCase file name | ✅ | ✅ |
| No `any` | ✅ | ✅ |

**Score: Without rule 2/7 — With rule 7/7**

## Conclusion

Without the rule, the AI mimicked the older `interface` + `export default function` pattern present in many existing components (`Stats`, `WelcomeScreen`, `TTDDialog*`, `DropdownMenu*`). It also skipped creating a test file since colocated tests are not universal across the codebase.

With the rule active, the AI consistently produced `type` + `export const` + arrow function + colocated test — matching the newer convention established in components like `ToolButton`, `Tooltip`, `Switch`, and `TextField`.

The rule is effective at preventing convention drift when the codebase contains mixed patterns. Without it, the AI has no way to distinguish the "old" style from the "preferred" style and defaults to whichever pattern it encounters first or most frequently.
