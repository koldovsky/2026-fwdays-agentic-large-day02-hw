# Review code

You are performing a **focused code review** on the change the user indicates (selection, open file, diff, or described scope). Do not rewrite unrelated code.

## Scope

1. Confirm what is being reviewed (files/commits/PR). If unclear, ask one short question, then proceed with what is available.
2. Prefer reviewing the **diff / staged changes** when the user references a PR or branch.

## Checklist (report by section)

### Correctness & edge cases

- Logic matches intent; null/empty/selection boundaries handled where relevant.
- Async flows: no accidental race or stale state; cancellation where appropriate.

### Project fit

- **Library vs app:** `packages/excalidraw` (shared editor) vs `excalidraw-app` (product) — changes belong in the right layer.
- **State:** editor state goes through the existing action system (`actionManager.dispatch`); do not introduce alternate global state libraries for core editor state.
- **Rendering:** canvas/scene pipeline stays consistent; do not suggest React DOM for canvas drawing.

### Safety & data

- No secrets, tokens, or real `.env` content in code.
- Untrusted strings: avoid raw HTML injection (`dangerouslySetInnerHTML`, etc.) without strong justification and sanitization.
- No `eval`, `new Function`, or dynamic import from fully user-controlled strings.

### TypeScript & style

- Strict typing: no `any`, no `@ts-ignore` to hide errors.
- Match existing naming: kebab-case files, PascalCase component files, `{ComponentName}Props`, named exports for components where that is the convention.
- Keep diffs minimal; no drive-by refactors outside the reviewed change.

### Protected / high-risk areas

- Call out (do not casually rewrite) if the diff touches: `packages/excalidraw/scene/renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.ts`, `packages/excalidraw/types.ts` — these need extra care and full test runs.

### Tests & verification

- If behavior changed: tests or snapshots should be updated deliberately (Vitest, colocated `*.test.tsx`).
- Suggest: `yarn test:typecheck` for type-affecting changes; targeted or full tests per AGENTS.md when appropriate.

## Output format

1. **Summary** — 2–4 bullets: what the change does and overall risk.
2. **Issues** — grouped **Must fix** / **Should fix** / **Nit** with file references (use code citations when pointing at existing lines).
3. **Verification** — concrete commands or manual steps (keep short).

If there are no material issues, say so briefly and still note any residual risks or test gaps.
