# Code review (per changed file)

## What this command does

Performs a **structured review of each file in the current change set** (staged, unstaged, or a list the user provides). For every file, the reviewer checks Excalidraw monorepo conventions, architecture, security, ESLint boundaries, and testing expectations, then produces a single **summary** with issues, severity, and concrete proposals.

Use this before opening a PR, after a large refactor, or when you want a second pass aligned with `.cursor/rules/*` and `AGENTS.md`.

## Instructions (Excalidraw-specific)

For **each changed file** (iterate in a stable order, e.g. path sort):

1. **Classify the file** — package (`packages/excalidraw`, `packages/element`, `excalidraw-app`, `firebase-project`, tests, config, etc.) so the right rules apply.
2. **Read the diff or full file** — focus on new/changed lines; use surrounding context for correctness and API usage.
3. **Apply the checklist below** — mark items N/A when the file type makes them irrelevant (e.g. skip React component rules for a pure `.json` config).
4. **Protected files** — If the path is under the protected list (see checklist), flag that changes require explicit approval and broader validation; do not treat edits as routine.
5. **`packages/excalidraw/`** — Confirm state changes go through `actionManager.dispatch()`, drawing stays on the canvas pipeline, and no new state/render frameworks or unapproved npm deps appear.
6. **`excalidraw-app/`** — Confirm secrets and URLs use `import.meta.env` / `VITE_APP_*`, Firebase paths match `firebase-project/` rules, and editor behavior is not duplicated from the library without reason.
7. **Security-sensitive code** — For DOM, SVG, export, import/restore, clipboard, encryption, or Firestore: check XSS sinks, CSP implications, validation of user content, and use of existing crypto/sync helpers.
8. **Tests** — For `*.test.ts(x)` or `**/tests/**`: Vitest + Testing Library patterns, typed fixtures, mocks from existing helpers where possible, snapshot discipline.

Cite existing code with the workspace format ```startLine:endLine:filepath``` when pointing at specific problems or fixes.

## Expected result

- A **per-file** subsection with checklist status (checked / failed / N/A) and short notes only where something fails or needs attention.
- A final **Summary** that states overall pass/fail, grouped **issues** (with severity: blocker / major / minor), **proposals** (actionable edits or follow-ups), and **optional test commands** from repo scripts (`yarn test:typecheck`, `yarn test:code`, `yarn test:other`, `yarn test:app --watch=false`, etc.) relevant to the touched paths.

## Checklist (per file)

Copy and fill per file; use `[x]` satisfied, `[ ]` problem, `[-]` not applicable.

### TypeScript and style

- [ ] No `any` and no `@ts-ignore` / `@ts-expect-error` unless justified inline and scoped (production code: stricter than tests).
- [ ] `import type { … }` used for type-only imports where appropriate (`@typescript-eslint/consistent-type-imports`).
- [ ] No unnecessary `eslint-disable` for rules this repo enforces; any disable has a one-line reason.

### Imports and package boundaries

- [ ] **No forbidden cross-package imports** per ESLint: in `packages/excalidraw/**`, no barrel import from `@excalidraw/excalidraw` (type-only imports allowed); no disallowed upward/`index` paths that violate `@typescript-eslint/no-restricted-imports`.
- [ ] No direct `jotai` imports — use `editor-jotai` (library) or `app-jotai` (app) per `no-restricted-imports`.
- [ ] Package-local rules respected (e.g. packages that must not depend on `@excalidraw/excalidraw` beyond types — see `packages/eslintrc.base.json` and overrides).
- [ ] `import/order` sensible (builtin → external → internal; `@excalidraw/**` grouped as configured).

### React / components (`packages/**/*.tsx`, app UI)

- [ ] Functional components and hooks only; props type named `{ComponentName}Props`.
- [ ] Named exports only (no default exports) for components in `packages/` per conventions.
- [ ] File naming: kebab-case for utilities, PascalCase for components.

### Excalidraw architecture (`packages/excalidraw/**`)

- [ ] State updates via **actionManager** / existing patterns — not Redux, Zustand, MobX, or ad-hoc global state for editor core.
- [ ] Drawing/rendering remains **canvas-based** (Scene → `renderScene()`); no react-konva, fabric.js, pixi.js.
- [ ] No **new npm dependencies** without explicit approval; prefer `packages/utils/` and existing helpers.

### Security (when file touches user content, DOM, SVG, export, import, encryption, or Firebase)

- [ ] User-controlled strings not concatenated into unsafe HTML/SVG sinks; no unjustified `dangerouslySetInnerHTML`, `innerHTML` with dynamic user data, or `eval` / `new Function` on user-derived input.
- [ ] Import/restore paths preserve validation; no bypassing checks for convenience.
- [ ] Encryption: Web Crypto helpers only; no custom crypto, no logging of keys/IVs/plaintext scenes.
- [ ] Firestore/client access compatible with `firebase-project/firestore.rules`; no broad permissive rules without review.

### excalidraw-app

- [ ] Config via `import.meta.env` / `VITE_APP_*`; no hardcoded production secrets, API keys, or DSNs.
- [ ] Editor behavior imported from `@excalidraw/excalidraw` where appropriate; no unnecessary duplication of core editor logic in the app.

### Protected files

- [ ] If this file is `packages/excalidraw/scene/renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.ts`, or `packages/excalidraw/types.ts`: change is **explicitly approved** and reviewer calls out full test + manual QA expectations; otherwise flag as **blocker** for merge without approval.

### Tests (`*.test.ts`, `*.test.tsx`, `**/tests/**`)

- [ ] Vitest + Testing Library; queries by role/label where practical.
- [ ] Fixtures typed; avoid `any` in tests when production types exist.
- [ ] Snapshots only updated intentionally; no flaky or environment-specific drift.

---

## Summary template (output at the end)

```markdown
## Code review summary

**Scope:** [branch / commit / list of files]
**Overall:** [Pass | Pass with notes | Needs work]

### Issues
| Severity | File | Finding |
|----------|------|---------|
| ... | ... | ... |

### Proposals
- [ ] ...

### Suggested verification
- `yarn test:typecheck`
- `yarn test:code`
- ... (tailor to changed areas)

### Notes
- ...
```

After completing the review, if any change touched architecture-sensitive `packages/excalidraw/` code, the reviewer may output **USING ARCHITECTURE CONSTRAINTS** once in the chat to signal alignment with `.cursor/rules/architecture.mdc` (optional but encouraged for substantive edits).
