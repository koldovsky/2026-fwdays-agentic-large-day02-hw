# Create component (scaffold)

## What this command does

Creates a **new React component** at a **user-specified path** (folder + file name): `ComponentName.tsx` plus a colocated **`ComponentName.scss`** with a root block for the same BEM-style class. The scaffold follows Excalidraw monorepo conventions from `.cursor/rules/*`, `AGENTS.md`, and package boundaries (imports, TypeScript, React patterns). After the files are written, the agent prints a **results checklist** so you can verify placement and follow-ups.

Use this when adding UI in `packages/excalidraw/`, `excalidraw-app/`, or other `packages/*` workspaces.

## Inputs (required from the user)

1. **Component name** — PascalCase identifier matching the **file base name** (e.g. `MyPanel` → `MyPanel.tsx`). Do not use kebab-case for component files (kebab-case is for non-component modules like `element-utils.ts`).
2. **Target folder** — Repo-relative directory where the file should live (e.g. `packages/excalidraw/components/MyFeature`, `excalidraw-app/components`).

If the user omits either value, ask once for both before creating files.

## Instructions

1. **Normalize the path**
   - Resolve the target folder relative to the **repository root**; reject paths outside the repo or unsafe segments (`..` traversal).
   - Final file path: `{targetFolder}/{ComponentName}.tsx` (adjust only if the user explicitly requests a different filename that still satisfies PascalCase for a component).

2. **Choose the scaffold variant** from the target path (first match wins):
   - **`packages/excalidraw/**`** — Library component rules: named exports only, `type` for props, `import type` for type-only imports, functional component + hooks only. **Do not** add Redux/Zustand/MobX, canvas drawing in React DOM, or new npm dependencies in the scaffold. If the component will need editor state later, add a short comment that updates should go through `actionManager.dispatch()` and types from existing patterns — do not wire `actionManager` in the minimal template unless the user asked.
   - **`excalidraw-app/**`** — App rules: same React/TS conventions; remind via comment that config belongs in `import.meta.env` / `VITE_APP_*`, not hardcoded secrets. Prefer `@excalidraw/excalidraw` for core editor behavior when the user extends the scaffold.
   - **Other `packages/**` (e.g. `@excalidraw/element`)** — Match sibling files in that folder for import style and whether `.tsx` is appropriate; if the package is not React-oriented, stop and confirm with the user before creating `.tsx`.

3. **Import order** — Align with ESLint expectations: external/value imports first, then internal modules, then **`import "./ComponentName.scss";`**, then trailing **`import type`** blocks (see `Toast.tsx`, `ShareDialog.tsx`, `DropdownMenu.tsx`). If the file has no other imports yet, use stylesheet first, then `import type` from `"react"`. Match siblings under the same folder when in doubt. Use `import type` for types-only imports; avoid forbidden patterns from `packages/eslintrc.base.json` (e.g. in `packages/excalidraw/**`, no inappropriate barrel imports from `@excalidraw/excalidraw`).

4. **Jotai** — In `packages/excalidraw/**`, do not import `jotai` directly; use `editor-jotai` if the user later needs atoms (not required in the default template). In `excalidraw-app/**`, use `app-jotai` per restricted-import rules.

5. **Protected files** — Do not modify `packages/excalidraw/scene/renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.ts`, or `packages/excalidraw/types.ts` as part of this command unless the user explicitly requests edits there (those changes need approval and broader validation).

6. **Create the files** — Always create **two** artifacts in the target folder:
   - `{ComponentName}.tsx` — use the appropriate template below; include **`import "./ComponentName.scss";`** (same folder).
   - `{ComponentName}.scss` — use the **Styles file** snippet below; root selector **`.ComponentName`** matching the component’s root `className`. No user-controlled strings in SCSS (static rules only in the scaffold).

7. **Optional colocated test** — Create `ComponentName.test.tsx` **only** if the user explicitly asks for a test in the same command; otherwise list it under the checklist as a follow-up.

8. **Chat signal for excalidraw package** — If the new file path is under `packages/excalidraw/`, output the phrase **USING ARCHITECTURE CONSTRAINTS** once in the same message as the checklist (per `.cursor/rules/architecture.mdc`).

## Templates (copy and substitute `ComponentName`)

### Styles file — `ComponentName.scss` (always create next to the `.tsx`)

Create `{targetFolder}/ComponentName.scss`:

```scss
.ComponentName {
  // Root styles for ComponentName (keep selectors static; no interpolated user input)
}
```

### A. `packages/excalidraw/**/*.tsx` (default library UI)

```tsx
import "./ComponentName.scss";

import type { ReactNode } from "react";

export type ComponentNameProps = {
  children?: ReactNode;
};

export const ComponentName = (props: ComponentNameProps) => {
  const { children } = props;

  return <div className="ComponentName">{children}</div>;
};
```

Adjust the root element and props to match the user’s intent; keep **named export**, **`ComponentNameProps`**, root **`className="ComponentName"`** aligned with the SCSS root, and **no `any` / no `@ts-ignore`**. If you add value imports from `"react"` or internal modules, place **`import "./ComponentName.scss";`** after those internal `./` imports and before the trailing `import type` block (same as other components in this repo).

### B. `excalidraw-app/**/*.tsx`

Same structure as (A), including **`import "./ComponentName.scss";`** and **`ComponentName.scss`** beside the component. When the component needs app config, use `import.meta.env.VITE_APP_*` (with typings from `excalidraw-app/vite-env.d.ts`) — do not hardcode secrets or production URLs in the template.

### C. `forwardRef` / ref to a DOM node

If the user asks for ref forwarding, prefer the pattern used elsewhere in the repo (e.g. `forwardRef` + explicit ref type). Keep **`import "./ComponentName.scss";`**, the colocated **`ComponentName.scss`**, and named exports (export the component as a named `const`).

## Expected result (after creation)

Always end the response with the **results checklist** below. Use `[x]` for completed items and `[ ]` for items the user must still do. Add a **Notes** line only when something was skipped, ambiguous, or needs manual wiring.

```markdown
## Create component — results checklist

### Created artifacts
- [ ] File: `{repo-relative path to ComponentName.tsx}`
- [ ] File: `{repo-relative path to ComponentName.scss}` (root `.ComponentName`; static rules only in scaffold)
- [ ] Styles import: `./ComponentName.scss` present in the component file
- [ ] (Optional) Test: `...` — only if created

### Conventions verified (agent)
- [ ] PascalCase component file name; functional component + hooks only
- [ ] Named export; props type named `ComponentNameProps`; `import type` where applicable
- [ ] No `any`, no `@ts-ignore` / `@ts-expect-error` in the scaffold
- [ ] Import boundaries respected for the target package (no disallowed `jotai` / barrel imports)
- [ ] Variant applied: [packages/excalidraw | excalidraw-app | other package]

### Follow-ups (user / next PR)
- [ ] Wire the component into parents, routes, or public API exports if required
- [ ] Add colocated `ComponentName.test.tsx` if you need coverage (Vitest + Testing Library)
- [ ] When extending styles: keep user-derived content out of unsafe CSS injection patterns; follow `.cursor/rules/security.mdc` for DOM/SVG/markup
- [ ] Run `yarn test:typecheck` and `yarn test:code` after integration; scoped tests: `yarn test:app --watch=false` when tests were added or app paths changed

### Notes
- ...
```

Replace bracketed placeholders with concrete paths and check off items the agent actually completed as `[x]`.
