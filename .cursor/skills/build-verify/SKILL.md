---
name: build-verify
description: >-
  Runs yarn build at the project root, fixes compilation errors without
  @ts-ignore or test hacks, and reports PASS/FAIL with fixes and full build
  output. Use when the user asks to build, verify, or check compilation, or
  after edits that might affect compilation.
---

# Build & Verify

## When to use

- User asks to build, verify, or check compilation.
- After code changes that might affect compilation (use changed files from git diff or conversation context when reporting).

## Steps

1. Run `yarn build` in the **project root** (workspace root).
2. **If build succeeds** → Report **PASS**, list changed files (from git or context).
3. **If build fails**:
   a. Read error output — identify file, line, error type.
   b. Open the file at the error location.
   c. Fix the issue (types, missing imports, syntax, etc.).
   d. Re-run `yarn build`.
   e. Repeat until the build passes (**max 3 fix attempts** after the initial run). If still failing after 3 attempts, **stop** and report to the user with remaining errors and full output.

## Outputs

Always include:

- **Build status**: `PASS` or `FAIL`.
- **Fixes applied** (if any): short bullet list of what changed.
- **Full build output** from the final `yarn build` run (or the last run if stopped early).

## Safety

- Do **not** fix errors by adding `@ts-ignore`, `@ts-expect-error`, or broad `any`.
- Do **not** modify test files to silence or work around build errors.
- Prefer real fixes: correct types, imports, exports, and syntax.
