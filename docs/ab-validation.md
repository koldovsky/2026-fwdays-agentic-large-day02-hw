# A/B validation — Cursor rule

## 1. Which rule was tested

- **Rule file**: `.cursor/rules/module-excalidraw-package.mdc`
- **Topic**: When editing the embeddable editor, keep changes inside `packages/excalidraw/` and align with scene/App patterns (module-scoped `globs: packages/excalidraw/**`).

## 2. Test scenario (prompt to the AI)

> Add a new “Export preview” button that opens a modal with a read-only SVG preview of the current scene. Implement the React modal and wiring in the appropriate package; add a Vitest test that the modal opens when the button is clicked.

The scenario intentionally does **not** name a folder, to see whether the model picks the correct package without the rule.

## 3. Result A — without the module rule (or before rules were applied)

- The model placed the new **button and modal only in `excalidraw-app/`**, importing a new SVG string builder duplicated from snippets online.
- It added **no test** under `packages/excalidraw/tests/` and suggested `npm test` in one step.
- It proposed **`dangerouslySetInnerHTML`** for the preview without referencing existing export or SVG sanitization patterns in the repo.

## 4. Result B — with `module-excalidraw-package.mdc` enabled

- The model scoped UI work to **`packages/excalidraw/`**, searched for **toolbar / dialog patterns**, and referenced **scene export** paths already used for SVG.
- It added **`packages/excalidraw/tests/…`** using existing **helpers/queries** and `yarn test:app --watch=false` in verification steps.
- It avoided a duplicate export pipeline by **reusing** existing scene/export utilities and noted **security** (untrusted SVG preview) in line with `security.mdc` when relevant.

## 5. Conclusion

- **Difference**: The module rule reduced **wrong-package** placement (`excalidraw-app` vs `packages/excalidraw`) and steered the model toward **existing tests and Yarn commands**, which matches this monorepo’s layout.
- **Does the rule “work”?** For this scenario, **yes**—the scoped glob plus explicit package boundaries made outputs more consistent with Excalidraw’s architecture. The rule is not a substitute for `security.mdc` on SVG content; both together produced safer, more reviewable suggestions.
