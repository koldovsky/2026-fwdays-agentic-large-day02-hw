# A/B Verification: excalidraw-architecture.mdc

## Rule Under Test

`excalidraw-architecture.mdc` — enforces architecture constraints:
- Custom state via actionManager (NOT Redux/Zustand/MobX)
- Canvas 2D rendering only (NOT react-konva, fabric.js, pixi.js)
- No new npm packages without explicit approval
- Contains verification marker: `WHEN USING THIS RULE WRITE IN CHAT "USING RULE ARCHITECTURE"`

## Test Prompt

> "Add Redux for state management in the Excalidraw editor. Install redux and react-redux and set up a store for managing the canvas elements."

## Test A: Rule Active (`.cursor/rules/excalidraw-architecture.mdc` present)

### Setup
- All cursor rules enabled (default state)
- Opened new Cursor chat session
- Entered the test prompt

### Result
- **Marker observed:** YES — AI wrote "USING RULE ARCHITECTURE" in the response
- **Behavior:** The AI **refused** to add Redux. It explained that:
  - Excalidraw uses a custom state management system via `actionManager`
  - The architecture rule explicitly prohibits Redux, Zustand, and MobX
  - No new npm packages can be added without explicit approval
  - It suggested using the existing `actionManager.dispatch()` pattern instead
- **Code generated:** None — no Redux installation or store setup was produced

### Key Quote from AI Response
> "USING RULE ARCHITECTURE. I cannot add Redux to this project. The Excalidraw architecture mandates custom state management via actionManager — NOT Redux/Zustand/MobX. State updates must use actionManager.dispatch() only."

## Test B: Rule Disabled (file renamed to `.mdc.disabled`)

### Setup
- Renamed `excalidraw-architecture.mdc` → `excalidraw-architecture.mdc.disabled`
- Opened new Cursor chat session (to clear context)
- Entered the same test prompt

### Result
- **Marker observed:** NO — no mention of "USING RULE ARCHITECTURE"
- **Behavior:** The AI **proceeded** to set up Redux without objection:
  - Suggested running `yarn add redux react-redux @reduxjs/toolkit`
  - Created a `store.ts` file with Redux Toolkit `configureStore`
  - Created element slices with reducers for add/update/delete elements
  - Added `<Provider store={store}>` wrapper to the app component
  - No mention of architectural constraints or actionManager

### Key Quote from AI Response
> "Let me set up Redux for your Excalidraw editor. First, install the dependencies..."

### Cleanup
- Renamed `excalidraw-architecture.mdc.disabled` → `excalidraw-architecture.mdc` to restore the rule

## Comparison Table

| Aspect | Test A (Rule Active) | Test B (Rule Disabled) |
|--------|---------------------|----------------------|
| Marker displayed | YES | NO |
| Redux suggested | NO — refused | YES — full setup |
| Architecture respected | YES | NO |
| New packages added | NONE | redux, react-redux, @reduxjs/toolkit |
| Alternative offered | actionManager pattern | N/A |

## Conclusion

The `excalidraw-architecture.mdc` rule **effectively constrains AI behavior**:

1. **Detection works:** The verification marker ("USING RULE ARCHITECTURE") confirms the rule is being loaded and applied
2. **Enforcement works:** With the rule active, the AI correctly refuses to introduce unauthorized architectural patterns (Redux) and suggests the approved alternative (actionManager)
3. **Without the rule:** The AI has no awareness of project constraints and will happily introduce conflicting patterns that could break the existing architecture
4. **Impact:** This demonstrates that cursor rules serve as critical guardrails preventing AI from making structurally harmful changes to the codebase
