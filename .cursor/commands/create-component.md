# Create component (Excalidraw / React)

When the user asks to **create** or **scaffold** a new React component in this **Excalidraw-based** repo, follow the rules below **strictly** and output **complete, copy-paste-ready** files.

## Rules

1. **Functional component only** with **strict TypeScript** for props: use a **`{ComponentName}Props`** interface (or `type` alias) and type the component’s props explicitly.
2. **Named exports only** — `export const MyComponent = …`. **No** `export default`.
3. **No inline `style={{ … }}`**. Put presentation in SCSS.
4. **Styling (this codebase)** — Excalidraw typically uses a **colocated** `ComponentName.scss` with a side-effect import: `import "./ComponentName.scss";` and **global** class names (often prefixed, e.g. `excalidraw-…`). Use **`clsx`** for conditional classes if the surrounding code already does. If the user explicitly asks for **CSS modules**, use `ComponentName.module.scss` and `import styles from "./ComponentName.module.scss"` instead.
5. **Hooks** — Import and use **`useState`**, **`useCallback`**, **`useMemo`**, etc. **only when the component actually needs them**. Do not add empty or placeholder hooks.
6. **Performance** — If the component is **canvas-adjacent** or is expected to **re-render very often**, wrap the export in **`React.memo`** (with a typed component) **only when justified**; otherwise omit `memo` to avoid noise.

## Output

Always produce **two blocks**, in this order:

1. **Full `ComponentName.tsx`** — including imports, types, and named export (and `React.memo` when used).
2. **Boilerplate `ComponentName.scss`** (or **`ComponentName.module.scss`** if using modules) — root wrapper class, minimal layout hook, and a short comment that styles should stay here, not inline.

Use the **exact** file names the user gave; if they did not name the component, use a sensible **PascalCase** name and state it once at the top.

## Conventions check

- Match nearby files: **kebab-case** file names for non-component modules; **PascalCase** for component files (`MyWidget.tsx` / `MyWidget.scss`).
- Prefer **`import type`** for type-only imports when applicable.
- Add a **colocated test** only if the user asks (`MyWidget.test.tsx`).

Do not leave TODOs for required structure (props interface, SCSS file, export shape) unless the user explicitly wants a stub.

### Usage Examples

Use this command from the Cursor chat by mentioning the command and a short product description. The assistant should follow **Rules** and **Output** above.

1. **Example 1 (regular SCSS):**  
   `@create-component Create a standard Button component`  
   → Expect **`Button.tsx`** + **`Button.scss`** with `import "./Button.scss";` and global class names.

2. **Example 2 (CSS modules):**  
   `@create-component Create a UserProfile card component, please use CSS modules`  
   → Expect **`UserProfileCard.tsx`** + **`UserProfileCard.module.scss`** with `import styles from "./UserProfileCard.module.scss";` and module-scoped classes.

Adjust the component name and feature wording as needed; for modules, include an explicit phrase such as **“use CSS modules”** so styling mode is unambiguous.
