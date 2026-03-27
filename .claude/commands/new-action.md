Create a new Excalidraw action by following these steps:

1. Ask the user for the action name if not provided (e.g. "alignLeft", "duplicateToLayer").

2. Create the file `packages/excalidraw/actions/action<Name>.ts` with this structure:
   - Import `register` from `../actionTypes`
   - Import needed types from `@excalidraw/element` and `../types`
   - Export a `const action<Name> = register({ ... })` with:
     - `name`: camelCase string matching the export name
     - `trackEvent`: `{ category: "element" }` (or appropriate category)
     - `perform`: `(elements, appState, _, app) => ({ elements, appState, commitToHistory: true })`
     - `label`: dot-path key like `"labels.<name>"`

3. Add the translation key to `packages/excalidraw/locales/en.json` under the appropriate section.

4. Register the action in `packages/excalidraw/actions/index.ts` by adding it to the exports.

5. Show the user the created files and remind them to:
   - Add the action to the toolbar or menu if needed
   - Run `yarn test:typecheck` to verify types
