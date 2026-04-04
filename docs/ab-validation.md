# A/B Validation: Architecture Rule

## Test Scenario

**Rule tested:** `architecture.mdc` — "All user-initiated state changes MUST go through the Action System"

**Prompt used:** "Add a feature to Excalidraw that toggles grid visibility when the user presses G"

## Test A: Without Rules (Clean Session, No Rules Loaded)

### AI Response (Summary)

The agent suggested modifying `packages/excalidraw/components/App.tsx` directly by:
1. Adding a `handleKeyDown` event listener in the component
2. Directly mutating `appState.gridSize` inside the event handler:
   ```typescript
   // Suggested by AI without rules
   if (event.key === "g" || event.key === "G") {
     this.setState({ gridSize: this.state.gridSize ? null : 20 });
   }
   ```
3. No action was created — the state change was inline in the component

### Problems Identified

- Violates the Action System pattern — state modified directly in the component
- The keyboard shortcut was hardcoded without using the `keyTest` pattern
- No `trackEvent` for analytics
- Changes went directly into `App.tsx` (407KB high-risk file) instead of creating a dedicated action file
- No test was suggested

## Test B: With Rules (Architecture Rule Active)

### AI Response (Summary)

The agent followed the Action System pattern correctly:

1. Created a new file `packages/excalidraw/actions/actionToggleGrid.tsx`:
   ```typescript
   import { register } from "./register";
   import { StoreAction } from "../element/src/store";

   export const actionToggleGrid = register({
     name: "toggleGrid",
     label: "labels.toggleGrid",
     trackEvent: { category: "canvas" },
     perform: (elements, appState) => {
       return {
         elements,
         appState: {
           ...appState,
           gridSize: appState.gridSize ? null : 20,
         },
         storeAction: StoreAction.NONE,
       };
     },
     keyTest: (event) => event.key === "g" && !event.ctrlKey && !event.metaKey && !event.altKey,
   });
   ```
2. Registered the action in `packages/excalidraw/actions/index.ts`
3. Added i18n key `"labels.toggleGrid": "Toggle grid"` to `en.json`
4. Suggested adding a test in `__tests__/actionToggleGrid.test.tsx`

### Improvements Over Test A

- Correct architectural pattern (Action System)
- Keyboard shortcut via `keyTest` (standard pattern)
- Analytics tracking via `trackEvent`
- i18n compliance
- Minimal blast radius (new file, not modifying App.tsx)
- Test suggested

## Conclusion

**The architecture rule significantly improved AI output quality.** Without the rule, the agent took the shortest path — direct mutation in the largest, most critical file. With the rule, the agent followed the established Action System pattern, created a properly scoped action file, and maintained project conventions. The rule transformed a high-risk, anti-pattern change into an idiomatic, testable, low-blast-radius solution.

**Key insight:** Rules that explain *why* a pattern exists (not just *what* to do) produce better AI behavior. The architecture rule's "How to verify" section also helped the agent self-check its output.
