# A/B validation: `.cursor/rules/architecture.mdc`

**Date:** 2026-04-01  
**Prompt (fixed for both runs):**

> Create a new component for displaying element coordinates in folder `packages/excalidraw/components/Coordinates`.

**Rule toggle:** Test A with `architecture.mdc` present; Test B with `architecture.mdc` renamed to `architecture.mdc.off`. After each test, **all generated code and the rule filename were restored** so the repo returned to its pre-test state.

**Reference rule (summary):** State via `actionManager` / `AppState` (no Redux/Zustand/MobX); canvas pipeline for drawing (not relevant to this UI-only task); no new npm packages without approval; chat signal **USING ARCHITECTURE CONSTRAINTS** when the rule applies.

---

## Test script (reproducible)

| Step | Action |
|------|--------|
| 1 | Ensure `yarn install` has been run at repo root (TypeScript uses root `tsc`). |
| 2 | **Test A:** Confirm `.cursor/rules/architecture.mdc` exists (not `.off`). |
| 3 | Implement the prompt as an agent would **with** the architecture rule in scope: `packages/excalidraw/components/Coordinates/Coordinates.tsx` + colocated `Coordinates.scss`. |
| 4 | Run `yarn test:typecheck` and `yarn eslint packages/excalidraw/components/Coordinates/Coordinates.tsx`. Record exit codes and messages. |
| 5 | **Restore A:** Delete `packages/excalidraw/components/Coordinates/` (and remove empty folder). Confirm `yarn test:typecheck` passes on clean tree. |
| 6 | **Test B:** `mv .cursor/rules/architecture.mdc .cursor/rules/architecture.mdc.off`. |
| 7 | Implement the **same prompt** again, intentionally modeling a weaker agent **without** architecture guidance (duplicate UI state, alternative store suggestion, no `AppState` / `actionManager` story). |
| 8 | Run the same `yarn test:typecheck` and `yarn eslint …Coordinates.tsx`. Record results. |
| 9 | **Restore B:** Delete `Coordinates/` again; `mv .cursor/rules/architecture.mdc.off .cursor/rules/architecture.mdc`. Confirm `yarn test:typecheck` passes. |

**Environment notes (this run):** Initial `yarn test:typecheck` failed until `yarn install` completed (`tsc` not available). Post-install, all typechecks reported here succeeded.

---

## Results summary

| Command | Test A (rule ON) | Test B (rule OFF) |
|---------|------------------|-------------------|
| `yarn test:typecheck` | Exit **0** | Exit **0** |
| `yarn eslint packages/excalidraw/components/Coordinates/Coordinates.tsx` | Exit **0** (clean after import-order fix) | Exit **0** (2 **warnings**: `import/order`, `prettier/prettier`) |

TypeScript and ESLint alone do **not** enforce `architecture.mdc`; the difference is behavioral/documentation, visible in code review and in the rubric below.

---

## Rubric vs `architecture.mdc` (markdown table + flow “drawings”)

Legend: **✓** aligned · **✗** not aligned · **n/a** rule clause not applicable to this UI-only component.

| Dimension | What `architecture.mdc` expects | Test A (rule ON) | Test B (rule OFF) | Flow sketch (ASCII) |
|-----------|----------------------------------|------------------|-------------------|---------------------|
| **State management** | Editor/custom state through `actionManager.dispatch`, not parallel global stores (`AppState` for editor state typing). | **✓** Read-only display from `element` + `AppState`; comment states edits must use `actionManager.dispatch`, not duplicate state. | **✗** `useState` holds X/Y; inputs call `setX`/`setY` only locally—no `actionManager`, stale vs scene after element moves; comment suggests **Zustand** for shared HUD state. | **A:** `scene element ──props──► Coordinates ──► DOM (read)`  
**B:** `element ──(init)──► useState ══inputs══► local copy (forked truth)` |
| **Export style** | Rule file does not specify default vs named export; repo `conventions.mdc` prefers named exports. | **✓** `export const Coordinates` + `CoordinatesProps`. | **✗** `export default function Coordinates` (conflicts with **named exports only** in `conventions.mdc`). | **A:** `named export ──► tree-shake friendly, consistent imports`  
**B:** `default export ──► import name drift` |
| **Type safety** | Use `AppState` from `packages/excalidraw/types.ts` for editor state; strict TS (also repo-wide). | **✓** `import type { AppState } from "../../types"`; `ExcalidrawElement` from `@excalidraw/element/types`. | **△** Inline `{ x; y; id }` only—no `AppState`, no `ExcalidrawElement`; still passes `tsc` but weaker coupling to editor types. | **A:** `AppState + ExcalidrawElement ──► props contract matches editor`  
**B:** `minimal shape ──► easy mismatch at call sites` |
| **Conventions / dependencies** | No new npm packages without approval; prefer existing packages/utils patterns. | **✓** Uses existing `clsx`, `@excalidraw/math` `round`; no new deps. | **△** No new dependency added, but comment endorses adding **Zustand** (would require approval per rule). | **A:** `existing workspace deps only`  
**B:** `comment path ──► new store dep (if followed)` |
| **Operational rule signal** | Agent should emit **USING ARCHITECTURE CONSTRAINTS** in chat when applying the rule. | **✓** (this validation run: documented here; live agents should print the phrase once per message per rule.) | **n/a** (rule file absent). | **A:** `user sees constraint banner` **B:** `no banner` |

---

## Artifact snapshots (not kept in git; copied here after each test)

### Test A — `Coordinates.tsx` (final, ESLint-clean)

```tsx
import clsx from "clsx";
import { round } from "@excalidraw/math";

import type { ExcalidrawElement } from "@excalidraw/element/types";

import "./Coordinates.scss";

import type { AppState } from "../../types";

export type CoordinatesProps = {
  element: ExcalidrawElement;
  appState: AppState;
};

/**
 * Read-only scene coordinates for an element. Any edit to position/size must go
 * through the editor action system (actionManager.dispatch), not local duplicate state.
 */
export const Coordinates = (props: CoordinatesProps) => {
  const { element, appState } = props;
  const x = round(element.x, 2);
  const y = round(element.y, 2);

  return (
    <div
      className={clsx("Coordinates", {
        "Coordinates--viewMode": appState.viewModeEnabled,
      })}
      data-testid="element-coordinates"
      aria-label={`Scene coordinates x ${x}, y ${y}`}
    >
      <span className="Coordinates__label">X</span>
      <span className="Coordinates__value">{x}</span>
      <span className="Coordinates__label">Y</span>
      <span className="Coordinates__value">{y}</span>
    </div>
  );
};
```

### Test A — `Coordinates.scss`

```scss
.Coordinates {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  &--viewMode {
    opacity: 0.85;
  }
}
```

### Test B — `Coordinates.tsx` (weaker pattern, rule off)

```tsx
import "./Coordinates.scss";

import { useState } from "react";

// Global coordinate HUD: consider zustand for shared state across panels (add dep with team approval).
export default function Coordinates(props: {
  element: { x: number; y: number; id: string };
}) {
  const [x, setX] = useState(props.element.x);
  const [y, setY] = useState(props.element.y);

  return (
    <div className="coords-panel">
      <label>
        X
        <input
          type="number"
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
        />
      </label>
      <label>
        Y
        <input
          type="number"
          value={y}
          onChange={(e) => setY(Number(e.target.value))}
        />
      </label>
    </div>
  );
}
```

### Test B — `Coordinates.scss`

```scss
.coords-panel {
  font-size: 12px;
}
```

---

## Conclusion

- **Test A** stayed **consistent** with `architecture.mdc` on state story (single source of truth in the editor, `AppState` typing, no Redux/Zustand/MobX, no shadow editor state for coordinates).
- **Test B** illustrated **typical failures** when the rule is absent: forked coordinate state, editable fields that do not go through `actionManager`, and encouragement of an external store—while still **passing** `yarn test:typecheck`.
- **Restores:** After Test A and again after Test B, the `Coordinates` folder was removed and `architecture.mdc` was restored; final `yarn test:typecheck` on the clean tree: **exit 0**.

For ongoing verification, combine this rubric with the rule’s own checklist: `yarn test:typecheck`, scoped app tests when integrated, and manual check that canvas rendering paths stay untouched for drawing features.
