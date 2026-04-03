---
description: TypeScript and React coding conventions for Excalidraw
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---

# Coding Conventions

## TypeScript

- Use TypeScript for ALL new code — no plain `.js` files in `packages/` or `excalidraw-app/`.
- Enable and respect strict mode (already set in `tsconfig.json`).
- Prefer `const` and `readonly` — avoid mutation unless performance-critical.
- Use optional chaining (`?.`) and nullish coalescing (`??`) instead of manual null checks.
- Avoid `any`; use `unknown` and narrow it, or define a proper type.
- Optimize for CPU cycles over RAM: prefer in-place operations and avoid unnecessary allocations in hot paths.

## Naming

| Artifact | Convention | Example |
|---|---|---|
| React component | PascalCase | `ToolButton` |
| Interface / Type alias | PascalCase | `ExcalidrawElement` |
| Constant (module-level) | ALL_CAPS | `DEFAULT_FONT_SIZE` |
| Variable / function | camelCase | `getSelectedElements` |
| CSS module class | camelCase | `.toolbarButton` |

## React

- Use **functional components** with hooks — no class components.
- Never call hooks conditionally or inside loops.
- Keep components focused; extract sub-components when JSX exceeds ~80 lines.
- Use CSS Modules for styling (`.module.scss`). No inline styles except for dynamic values.
- Use `jotai` atoms for shared/global state; local state with `useState`.

## Geometry / Math

- Always use the `Point` type from `@excalidraw/math` instead of ad-hoc `{ x, y }` objects.
- Include `packages/math/src/types.ts` context when writing math-related code.

## How to verify

1. Run `yarn test:code` (ESLint) — must pass with zero errors.
2. Run `yarn test:other` (Prettier) — must pass with zero errors.
3. Search for `any` usage: `grep -rn ": any" packages/ excalidraw-app/src/` — review each hit.
