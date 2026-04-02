# A/B Test Report: Cursor Rule for Excalidraw Element Immutability & Versioning

**Document type:** A/B test (rule-off vs rule-on)  
**Product / codebase:** Excalidraw monorepo  
**Role:** QA / quality assessment of AI-assisted code generation  

---

## 1. Objective

Evaluate whether a **Cursor project rule** that instructs the model to **enforce immutability and correct version bumping** for Excalidraw elements changes generated code in a way that:

- Aligns with Excalidraw’s **element update model** (new object references, `version`, `versionNonce`, `updated`).
- Reduces risk of **stale scene state**, **broken collaboration sync**, and **undo/redo inconsistencies**.
- Steers implementations toward established APIs such as **`newElementWith`** from `@excalidraw/element` rather than ad-hoc in-place mutation.

---

## 2. Test Scenario

| Aspect | Description |
|--------|-------------|
| **Control (Variant A)** | Same user intent / prompt, model **without** the immutability + versioning rule. |
| **Treatment (Variant B)** | Same user intent / prompt, model **with** the rule active. |
| **Stimulus** | Implement updating an element’s width (e.g. clamp width, optional resize-from-center), using the element/scene APIs. |
| **Success criteria (qualitative)** | Generated code uses immutable updates and bumps element identity fields appropriately; avoids relying solely on in-place mutation + manual `triggerUpdate` unless that matches project patterns. |

*Note: This was a **pairwise comparison of representative outputs**, not a large-sample statistical A/B test.*

---

## 3. Code for Variant A (Generated Without the Rule)

```typescript
import { resizeSingleElement } from "@excalidraw/element";

function updateElementWidth(
  scene: Scene,
  element: ExcalidrawElement,
  originalElementsMap: ElementsMap,
  nextWidth: number,
  options?: { fromCenter?: boolean },
) {
  const clamped = Math.max(MIN_WIDTH_OR_HEIGHT, nextWidth);
  resizeSingleElement(
    clamped,
    element.height,
    element,
    element,
    originalElementsMap,
    scene,
    "e", // or "w" if you want the opposite edge fixed
    { shouldResizeFromCenter: options?.fromCenter ?? false },
  );
  scene.triggerUpdate(); // if callers don’t already
}
```

---

## 4. Analysis of Variant A

**Strengths**

- Uses a **real, domain-specific API** (`resizeSingleElement`) with sensible inputs (clamped width, anchor edge, center resize flag).
- **Readable** as a thin wrapper around geometry logic already implemented in `@excalidraw/element`.

**Risks and gaps (relative to the rule’s goal)**

- **Immutability:** The snippet passes the **same `element` reference** twice into `resizeSingleElement` (as both “current” and binding targets). Whether that mutates in place or replaces in the map depends on **implementation details** of `resizeSingleElement` and how `scene` applies updates. Without an explicit **`newElementWith`-style** merge, reviewers must verify that **version / `versionNonce` / `updated`** are still handled correctly inside that path.
- **Version bumping:** The visible code does **not** show an explicit immutable copy or version increment; correctness hinges on **internal** behavior of `resizeSingleElement` + scene integration.
- **`scene.triggerUpdate()`:** Suggests a **manual refresh** pattern. If the scene already updates from immutable element replacement, this may be redundant or mask missing propagation; if the codebase relies on mutation, it may be necessary—**consistency with the rest of the app** must be validated in review and tests.
- **Hard-coded anchor (`"e"`)** and comment about `"w"` are easy to get wrong for product behavior (left vs right fixed edge); this is a **spec clarity** issue more than a versioning issue.

**QA verdict (Variant A):** **Functionally plausible** for resizing, but **weak evidence** in the snippet alone that immutability and versioning goals are **explicitly** satisfied—requires **code review + tests** against scene/collab behavior.

---

## 5. Code for Variant B (Generated With the Rule)

*Representative pattern (aligned with `newElementWith` from `@excalidraw/element`, as used across actions and export in this repo):*

```typescript
export const newElementWith = <TElement extends ExcalidrawElement>(
  element: TElement,
  updates: ElementUpdate<TElement>,
  /** pass `true` to always regenerate */
  force = false,
): TElement => {
  // ...
  return {
    ...element,
    ...updates,
    version: updates.version ?? element.version + 1,
    versionNonce: updates.versionNonce ?? randomInteger(),
    updated: getUpdatedTimestamp(),
  };
};
```

---

## 6. Analysis of Variant B

**Strengths**

- **Immutability by construction:** Returns a **new object** via spread, which fits React-style change detection and typical Excalidraw **element map** updates.
- **Versioning is explicit:** Increments **`version`**, refreshes **`versionNonce`**, and sets **`updated`**—the fields Excalidraw uses to reason about **staleness, sync, and history** (when wired through the normal update pipeline).
- **Aligns with existing codebase usage:** The project already imports and uses `newElementWith` from `@excalidraw/element` in multiple actions and tests, so this output **matches maintainer expectations** more closely than ad-hoc mutation.

**Limitations**

- The snippet is **generic**; it does not by itself implement **width resize + anchor + clamp**. The model must still **compose** `newElementWith` (or equivalent) with **`resizeSingleElement`** or other geometry helpers and then **replace** the element in the scene—Variant B alone is not a full feature implementation.
- **`force` flag** behavior is omitted (`// ...`); reviewers should confirm it matches the real API when copying into production code.

**QA verdict (Variant B):** **Strong alignment** with the stated rule goal (immutability + version bumping). **Integration** with scene update APIs still needs verification in a complete patch.

---

## 7. Conclusions

| Criterion | Variant A (no rule) | Variant B (with rule) |
|-----------|---------------------|------------------------|
| Clarity of resize behavior | High (direct `resizeSingleElement` usage) | Low in snippet alone (pattern is about updates, not geometry) |
| Explicit immutability | Not demonstrated in the shown code | Clear (`{ ...element, ...updates }`) |
| Explicit versioning / sync fields | Not shown; depends on internals | Clear (`version`, `versionNonce`, `updated`) |
| Fit with existing `@excalidraw/element` patterns | Mixed | Strong (`newElementWith` is already used widely in-repo) |

**Overall conclusion:** The rule appears **effective at steering the model toward the canonical immutable update primitive** (`newElementWith`) and **documented versioning semantics**, which supports **collaboration, history, and predictable scene updates**. Variant A can still be valid if `resizeSingleElement` and the scene layer **already** enforce the same invariants, but the **generated snippet does not make that contract obvious**, increasing **review burden and regression risk**.

**Recommendations**

1. **Keep the rule** if the primary goal is to bias AI output toward **`newElementWith` + explicit version fields** and away from opaque mutation.
2. **Augment prompts or examples** in the rule so the model **combines** geometry APIs (`resizeSingleElement`, etc.) **with** immutable replacement, not only one or the other.
3. **Gate merges** with targeted checks: scene updates after width change, **undo/redo**, and any **multiplayer/sync** tests your team already runs.

---

*End of report.*
