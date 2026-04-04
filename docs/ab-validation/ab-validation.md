# A/B Validation of rules

## A/B Test: architecture.mdc

### **Prompt**: "Create a component for element properties panel"

### **Result A (rule OFF)**: 
- **State management** — props are `elements` and `croppingElementId` only, no `AppState`, wired through `LayerUI` as a floating overlay. 
- **Export style** — named `ElementCoordinates` / `getDisplayCoordinates` re-exported from `packages/excalidraw/index.tsx` with a separate util file (`displayCoordinates.ts`). 
- **Type safety** — strict `ExcalidrawElement` usage, but coordinate math duplicated outside Stats. 
- **Conventions** — root-level `components/ElementCoordinates.tsx`, bespoke SCSS bar, parallel to Stats instead of extending it.

### **Result B (rule ON)**: 
- **State management** — props are `element` + `AppState`, aligned with how the app models selection and crop. 
- **Export style** — named exports only, surfaced via the `Stats` barrel (`Stats`, `ElementCoordinates`, `getElementDisplayCoordinates`). 
- **Type safety** — `AppState` and `ExcalidrawElement` on the API; shared `getElementDisplayCoordinates` keeps Position and read-only UI in sync. 
- **Conventions** — `Stats/ElementCoordinates.tsx`, `exc-stats__row` layout, helper in `Stats/utils.ts`, tests in `stats.test.tsx`.

### **Conclusion**: 
With the rule on, work stays on `AppState`, `Stats`, and one shared coordinate helper; with it off, you still avoid Redux but often get a `LayerUI` overlay and duplicated geometry—the main benefit is fitting the properties panel, not wiring `actionManager` into presentational UI.