# New base module in `packages/element`

The **`@excalidraw/element`** package is **TypeScript logic without React** (see `.cursor/rules/element-package.mdc`). A “component” here means a **new module** (`src/*.ts`) + test + registration in `index.ts`.

## Generate the scaffold

From the repository root (name in **kebab-case**, no subdirectories):

```bash
yarn element:new <kebab-name>
```

Example:

```bash
yarn element:new my-feature-helpers
```

The script will create:

- `packages/element/src/<kebab-name>.ts` — minimal stub export;
- `packages/element/tests/<kebab-name>.test.ts` — `describe` block + one sanity test;
- append `export * from "./<kebab-name>";` to `packages/element/src/index.ts` at the **end of the re-export block** (after the last `export * from "./…"`), without reordering existing lines.

## After generation

- Replace the stub with real logic; respect import layers (`@excalidraw/common`, `@excalidraw/math`, no `packages/excalidraw`).
- Expand tests for real behavior.
- When needed, run `yarn test:typecheck` and targeted tests for `packages/element`.

If the user did not provide a module name — ask for **one** kebab-case name, then run the command above or perform the same steps manually.
