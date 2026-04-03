# /review-code

Review code changes with a bug-first, risk-focused workflow for the Excalidraw monorepo.

## Required input

- `target`: file path, folder path, or PR/diff scope
- `focus` (optional): `correctness`, `regression`, `security`, `performance`, `tests`
- `severity` (optional, default `critical,high,medium,low`)
- `includeSuggestions` (optional, default `true`): include concrete fix proposals

## Command behavior

1. Inspect changed files first; prioritize risky areas (state, rendering, data restore, collaboration, imports).
2. Report findings ordered by severity:
   - `critical`
   - `high`
   - `medium`
   - `low`
3. For each finding, include:
   - exact reference (`path:line`)
   - impact/risk
   - why it is a problem
   - concrete fix direction (or patch suggestion)
4. Explicitly call out:
   - behavioral regressions
   - missing/weak tests
   - type-safety issues
   - security risks (input handling, unsafe HTML/SVG usage, unsafe parsing)
   - performance risks (hot paths, avoidable allocations, unnecessary rerenders)
5. If no issues are found, state: `No findings.` and list residual risks/testing gaps.
6. Respect protected-file constraints; never propose direct edits to:
   - `packages/excalidraw/scene/renderer.ts`
   - `packages/excalidraw/data/restore.ts`
   - `packages/excalidraw/actions/manager.ts`
   - `packages/excalidraw/types.ts`

## Output contract

Return review in this order:

1. `Findings` (severity-ordered, with `path:line`)
2. `Open questions / assumptions`
3. `Recommended tests`
4. `Optional patch plan` (smallest safe change set)

Keep feedback concrete and non-generic.

## Example invocations

`/review-code target=packages/excalidraw/components focus=correctness,tests`

`/review-code target="git diff origin/main...HEAD" focus=security,performance includeSuggestions=true`

