# review-code

Use this command when reviewing a change set before merge (self-review or teammate handoff).

## Goal

Produce a concise, high-signal review focused on correctness, project conventions, and blast radius.

## Steps

1. **Scope**
   - If `git` is available, summarize `git diff --stat` and list touched packages (`packages/*`, `excalidraw-app/`, `examples/*`).
2. **Rules & protected files**
   - Re-read `.cursor/rules/do-not-touch.mdc` and flag any edits under protected paths.
   - Check for new forbidden patterns from `.cursor/rules/architecture.mdc` (state libraries, canvas stacks).
3. **Quality gates**
   - Suggest: `yarn test:typecheck` and `yarn test:code` for the change scope.
   - If behavior changed, suggest targeted tests: `yarn test` with file filters when appropriate.
4. **Security**
   - Scan the diff mentally for secrets, unsafe URL handling, or new deps (align with `.cursor/rules/security.mdc`).
5. **Output**
   - **Blocking issues** (correctness, security, protected files).
   - **Nits** (style, naming) separated from blockers.
   - **Suggested follow-up tests** (explicit commands).

## Example

User: "`/review-code` — I touched `packages/excalidraw/components/Foo` and added a hook."

Expected: short scope summary, mention of `do-not-touch`/architecture rules if relevant, suggested `yarn test:typecheck` + `yarn test:code`, blocking vs nit sections.

## Constraints

- Do not rewrite the entire PR in one shot unless asked; prefer prioritized findings.
- Prefer actionable notes with file paths and concrete suggestions.
