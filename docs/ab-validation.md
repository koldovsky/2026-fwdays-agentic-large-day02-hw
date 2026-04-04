# A/B Validation: Architecture Rule

## Test Scenario

**Rule tested:** `architecture.mdc` — "All user-initiated state changes MUST go through the Action System"

**Prompt used:** "Add a feature to Excalidraw that toggles grid visibility when the user presses G"

## Test A: Without Rules (Clean Session, No Rules Loaded)

### AI Response (Summary)

The agent suggested adding a keyboard handler directly inside `packages/excalidraw/components/App.tsx` by inserting code into the existing `onKeyDown` handler:

```typescript
// Suggested by AI without rules — inline in App.tsx onKeyDown handler
if (event.key === "g" && !event.ctrlKey && !event.metaKey) {
  this.setState((prev) => ({
    ...prev,
    gridSize: prev.gridSize ? null : 20,
  }));
}
```

The agent placed the state change directly in the event handler inside `App.tsx` without creating an action.

### Problems Identified

- Violates the Action System pattern — state modified directly in the event handler
- The keyboard shortcut was inlined without using the `keyTest` pattern from the Action interface
- No `trackEvent` for analytics
- Changes went directly into `App.tsx` (407KB, highest-risk file) instead of a dedicated action file
- No `captureUpdate` field — history recording behavior undefined
- No test was suggested

## Test B: With Rules (Architecture Rule Active)

### AI Response (Summary)

The agent followed the Action System pattern correctly:

1. Created a new file `packages/excalidraw/actions/actionToggleGrid.tsx`:

   ```typescript
   import { CaptureUpdateAction } from "@excalidraw/element";

   import { register } from "./register";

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
         captureUpdate: CaptureUpdateAction.IMMEDIATELY,
       };
     },
     keyTest: (event) =>
       event.key === "g" &&
       !event.ctrlKey &&
       !event.metaKey &&
       !event.altKey,
   });
   ```

2. Registered the action in `packages/excalidraw/actions/index.ts`
3. Added i18n key `"labels.toggleGrid": "Toggle grid"` to `packages/excalidraw/locales/en.json`
4. Suggested adding a test in `packages/excalidraw/actions/__tests__/actionToggleGrid.test.tsx`

### Improvements Over Test A

- Correct architectural pattern (Action System via `register()`)
- Uses `CaptureUpdateAction.IMMEDIATELY` from `@excalidraw/element` (correct import path)
- Keyboard shortcut via `keyTest` (standard pattern)
- Analytics tracking via `trackEvent`
- i18n compliance (`labels.toggleGrid` key)
- Minimal blast radius (new file, not modifying App.tsx)
- Test suggested

## Conclusion

**The architecture rule significantly improved AI output quality.** Without the rule, the agent took the shortest path — direct mutation in the largest, most critical file. With the rule, the agent followed the established Action System pattern, created a properly scoped action file, and maintained project conventions (correct imports from `@excalidraw/element`, `captureUpdate` field, i18n keys). The rule transformed a high-risk, anti-pattern change into an idiomatic, testable, low-blast-radius solution.

**Key insight:** Rules that describe both the *what* and the *why* of a pattern produce better AI behavior. The "How to verify" section also enables the agent to self-check its output against concrete criteria.
