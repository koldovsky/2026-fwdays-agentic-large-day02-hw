# Code review

Run a **repeatable** review of the code in scope. Follow this checklist every time; adapt depth to change size (small diff = lighter pass, large change = full pass).

## 1. Establish scope

- If the user named files, paths, or a PR/branch: use that scope.
- Otherwise: use **current git changes** (`git diff`, `git status`) as the primary scope; if clean, ask what to review or use the last touched files from context.

## 2. Read before judging

- Open the changed files (and immediate callers/callees if the diff is unclear).
- Note package boundaries: `packages/excalidraw/` (library), `excalidraw-app/` (app), other `packages/*`.

## 3. Checklist (project rules)

Apply these in order; cite concrete lines or symbols when reporting issues.

| Area | What to verify |
|------|----------------|
| **Protected paths** | No unintended edits under paths listed in `.cursor/rules/do-not-touch.mdc` unless explicitly approved. |
| **Conventions** | Match `.cursor/rules/conventions.mdc` (functional components except documented exceptions, named exports, strict TS, file naming). |
| **Testing** | New or risky behavior has or updates tests per `.cursor/rules/testing.mdc`; snapshots only when behavior change is intentional. |
| **Security** | Follow `.cursor/rules/security.mdc` (secrets, XSS, unsafe URLs, user content handling). |
| **Product fit** | Change aligns with goals in `docs/product/PRD.md` and is not in the “do not spend time on” list in `.cursor/rules/keep-product-focus.mdc`. |
| **Monorepo hygiene** | Imports and types respect package boundaries; no unnecessary new dependencies. |

## 4. Quality bar

- **Correctness**: Logic, edge cases, error handling, async/state lifecycle where relevant.
- **Clarity**: Names, structure, duplication; prefer small focused changes over drive-by refactors.
- **Maintainability**: Tests and types support future changes; avoid `any` and `@ts-ignore`.

## 5. Output format

Respond with:

1. **Scope** — what was reviewed.
2. **Summary** — 2–4 bullets: overall risk and intent.
3. **Findings** — grouped by **Must fix** / **Should fix** / **Nit** (with file paths and brief rationale).
4. **Verification** — suggest commands when useful, e.g. `yarn test:typecheck`, `yarn fix`, and tests for touched packages (see `AGENTS.md`).

If there are no issues, say so explicitly and still note any **residual risks** or **manual QA** worth doing.

## 6. Optional deep pass

If the user asks for it or the change is large: trace a critical user flow, check accessibility of new UI, and flag performance concerns only with a concrete scenario or measurement gap.
