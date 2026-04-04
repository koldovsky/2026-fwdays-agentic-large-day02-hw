# Create Action

Generate a new Excalidraw action following the project's action system pattern.

## Instructions

When the user describes a new action to create:

1. **Create the action file** in `packages/excalidraw/actions/` named `action<Name>.ts` (or `.tsx` if it includes a PanelComponent)

2. **Follow the Action interface**:

   ```typescript
   import { CaptureUpdateAction } from "@excalidraw/element";

   import { register } from "./register";

   export const action<Name> = register({
     name: "<actionName>",
     label: "<human-readable label>",
     trackEvent: { category: "<category>" },
     perform: (elements, appState, formData, app) => {
       // Implement the action logic here
       // Return ActionResult: elements?, appState?, files? are optional
       // captureUpdate is required — controls history recording
       return {
         elements,
         appState,
         captureUpdate: CaptureUpdateAction.IMMEDIATELY,
       };
     },
     // Optional: guard when this action is available
     // predicate: (elements, appState, appProps, app) => true,
     keyTest: (event) => {
       // Optional: define keyboard shortcut
       return false;
     },
     // Optional: PanelComponent for properties panel UI
   });
   ```

3. **Register the action** by adding the import to `packages/excalidraw/actions/index.ts`

4. **Add i18n key** to `packages/excalidraw/locales/en.json` if the action has user-visible text

5. **Create a test file** at `packages/excalidraw/actions/__tests__/action<Name>.test.tsx`

6. **Verify**:
   - `yarn test:typecheck` passes
   - `yarn test:app` passes
   - The action appears in the correct context (toolbar, menu, or keyboard shortcut)
