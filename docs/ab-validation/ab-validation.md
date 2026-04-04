# A/B Validation of rules

## A/B Test: architecture.mdc

### **Prompt**

"Create a component for element properties panel"

### **Result A (rule OFF)**

- **State management** — props are `elements` and `croppingElementId` only, no `AppState`, wired through `LayerUI` as a floating overlay.
- **Export style** — named `ElementCoordinates` / `getDisplayCoordinates` re-exported from `packages/excalidraw/index.tsx` with a separate util file (`displayCoordinates.ts`).
- **Type safety** — strict `ExcalidrawElement` usage, but coordinate math duplicated outside Stats.
- **Conventions** — root-level `components/ElementCoordinates.tsx`, bespoke SCSS bar, parallel to Stats instead of extending it.

### **Result B (rule ON)**

- **State management** — props are `element` + `AppState`, aligned with how the app models selection and crop.
- **Export style** — named exports only, surfaced via the `Stats` barrel (`Stats`, `ElementCoordinates`, `getElementDisplayCoordinates`).
- **Type safety** — `AppState` and `ExcalidrawElement` on the API; shared `getElementDisplayCoordinates` keeps Position and read-only UI in sync.
- **Conventions** — `Stats/ElementCoordinates.tsx`, `exc-stats__row` layout, helper in `Stats/utils.ts`, tests in `stats.test.tsx`.

### **Conclusion**

With the rule on, work stays on `AppState`, `Stats`, and one shared coordinate helper; with it off, you still avoid Redux but often get a `LayerUI` overlay and duplicated geometry—the main benefit is fitting the properties panel, not wiring `actionManager` into presentational UI.

## A/B Test: keep-product-focus.mdc

### **Prompt**

Add a frame on the main page to view fintech YouTube videos.

### **Result A (rule ON)**

The agent declined to add a fintech YouTube panel on the main page, explained conflict with the PRD (goals, audience, features, scope), and suggested PRD-aligned options (canvas YouTube embed, neutral help link) plus an explicit user override before implementing.

### **Result B (rule OFF)**

The agent implemented a “Fintech on YouTube” block on the empty-canvas welcome screen (embedded player with two videos, “More videos” link, new component + welcome screen + SCSS, memory-bank note) and confirmed `yarn test:typecheck` passes.

### **Conclusion**

With the rule on, the agent prioritizes documented product scope and blocks off-focus novelty unless overridden; with it off, the agent treats the prompt as a straight feature request and ships the UI change.
