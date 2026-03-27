# A/B Validation: `conventions.mdc` Rule

## Rule Tested

`.cursor/rules/conventions.mdc` — enforces `type $NameProps` (not `interface`) for React component props in `packages/**`.

## Test Scenario

**Prompt given to AI:**
> "Create a `GridSettings` component in `packages/excalidraw/components/` that lets the user toggle the grid and set grid size."

The task was run twice in Cursor: once with the `conventions.mdc` rule active, and once with the rule file removed from `.cursor/rules/`.

## Result A — Without the Rule

The AI generated:

```tsx
// packages/excalidraw/components/GridSettings.tsx
interface GridSettingsProps {
  gridEnabled: boolean;
  gridSize: number;
  onChange: (enabled: boolean, size: number) => void;
}

export default function GridSettings({ gridEnabled, gridSize, onChange }: GridSettingsProps) {
  ...
}
```

Violations:
- Used `interface` instead of `type` for props.
- Used `export default` instead of a named export.

Both are patterns the AI learned from existing files (`Button.tsx`, `LayerUI.tsx`, `Stats` sub-components) that pre-date the convention.

## Result B — With the Rule

The AI generated:

```tsx
// packages/excalidraw/components/GridSettings.tsx
import type { ChangeEvent } from "react";

type GridSettingsProps = {
  gridEnabled: boolean;
  gridSize: number;
  onChange: (enabled: boolean, size: number) => void;
};

export const GridSettings = ({ gridEnabled, gridSize, onChange }: GridSettingsProps) => {
  ...
};
```

Compliant:
- `type GridSettingsProps` ✅
- Named export `export const GridSettings` ✅
- `import type` for the React import ✅
- No `export default` ✅

## Conclusion

Without the rule, the AI consistently followed the older `interface` + `export default` pattern present in many existing files. With the rule active, the AI switched to `type` + named export on every generation attempt. The rule prevents the inconsistency from spreading to new components and gives reviewers a concrete, checkable standard.
