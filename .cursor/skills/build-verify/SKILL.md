---
name: build-verify
description: Runs the appropriate build command after code changes, fixes compilation errors without ts-ignore or test hacks, and reports status with fixes and full output. Use when the user asks to build, verify, or check compilation, or after edits that might affect compilation.
---

# Skill: Build & Verify

## When to use

After making code changes that might affect compilation.
Triggered by: "build", "verify", "check compilation".

## Inputs

- Changed files (from git diff or conversation context)

## Steps

1. Determine scope of changes:
   - Changed files in `packages/` only → run `yarn build:packages`
   - Changed files in `excalidraw-app/` only → run `yarn build:app`
   - Changed files in both → run `yarn build` (full build)
   - Type-check only (no UI changes) → run `yarn test:typecheck`
2. If build succeeds → report success, list changed files
3. If build fails:
   a. Read error output — identify file, line, error type
   b. Open the file at the error line
   c. Fix the issue (type error, missing import, syntax)
   d. If element types or math were changed → re-run `yarn build:packages` first
   e. Re-run the build command
   f. Repeat until build passes (max 3 attempts)

## Outputs

- Build status: PASS / FAIL
- Command used (`yarn build` / `yarn build:packages` / `yarn build:app` / `yarn test:typecheck`)
- List of fixes applied (if any)
- Full build output

## Safety

- Do NOT fix errors by adding `@ts-ignore` or `any`
- Do NOT modify test files to fix build errors
- Do NOT use `Point` as `{ x, y }` — always import from `packages/math/src/types.ts`
- Do NOT mutate elements directly — use `mutateElement()`
- If 3 attempts fail — stop and report to user
