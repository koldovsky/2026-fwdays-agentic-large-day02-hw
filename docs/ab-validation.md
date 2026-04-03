# A/B rule validation (Day 2)

This file satisfies the grading path `docs/ab-validation.md` from `.coderabbit.yaml`. Same methodology is summarized for course docs under `docs/day2/rule-ab-validation.md`.

**Method**

1. **Baseline (rule off)** — disable the rule (e.g. rename `.mdc` → `.mdc.off` or clear `globs` / `alwaysApply`), new chat.
2. **With rule** — enable rule, new chat, **same prompt**.
3. Compare: state management, exports, typing, test suggestions.

---

## Test 1 — `architecture.mdc`

**Rule tested:** `.cursor/rules/architecture.mdc` (core editor architecture).

**Scenario (prompt to the agent)**

> Create a new React component for displaying element properties: type, position (x,y), width, height, and rotation. It should live in the core editor package and follow project patterns.

**Result A — without the rule (baseline)**

- Often suggests a global client store (`useState` for “editor truth”, Zustand, Redux) instead of `actionManager` / existing editor flows.
- May propose `react-konva`, Fabric, or Pixi for UI that should stay on the existing canvas pipeline.

**Result B — with the rule applied**

- Stays with `actionManager`, `AppState`, and `renderScene`/canvas patterns described in the rule.
- Avoids forbidden state libraries and extra canvas stacks; aligns exports/types with `packages/excalidraw/components`.

**Conclusion**

The rule materially reduces incorrect state and rendering-stack suggestions for work under `packages/excalidraw/**`.

---

## Test 2 — `conventions.mdc`

**Rule tested:** `.cursor/rules/conventions.mdc`.

**Scenario (prompt)**

> Add a small utility component `LayerBadge` in `packages/excalidraw/components` that shows a string label and optional count. Keep it simple.

**Result A — without the rule**

- More frequent `export default`, loose or missing props type, no mention of colocated `LayerBadge.test.tsx`.

**Result B — with the rule applied**

- Functional component, named export `LayerBadge`, `LayerBadgeProps`, `import type` where appropriate; suggests colocated test when behavior warrants it.

**Conclusion**

The conventions rule improves export shape, typing discipline, and test colocation prompts for new components.
