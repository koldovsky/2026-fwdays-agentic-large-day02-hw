---
name: build-verify
description: Runs yarn build at the project root after code changes, fixes compilation errors without ts-ignore or test hacks, and reports status with fixes and full output. Use when the user asks to build, verify, or check compilation, or after edits that might affect compilation.
---

# Build & Verify

## When to use

- After code changes that might affect compilation.
- When the user asks to build, verify, or check compilation.

## Context (this repo)

Root `yarn build` runs the app build (`yarn --cwd ./excalidraw-app build`). Run it from the **repository root**.

## Inputs

- Changed files: from `git diff` or conversation context (list them in the report when build passes).

## Steps

1. Run `yarn build` in the project root (use the workspace path; prefer absolute `cwd` on Windows).
2. **If build succeeds** → Report `PASS`, list changed files relevant to the work, and include the full build output.
3. **If build fails**:
   - Parse the error output (file, line, message).
   - Open the reported file at the error location.
   - Fix the underlying issue (types, imports, syntax, missing exports). Prefer narrow, correct fixes.
   - Re-run `yarn build`.
   - Repeat until pass or **3 failed attempts** (count rounds that still fail after fixes).

## Outputs (always)

| Item | Content |
|------|---------|
| Status | `PASS` or `FAIL` |
| Fixes | Bullet list of what changed (empty if none) |
| Log | **Full** terminal output from the last `yarn build` run |

## Safety

- Do **not** silence errors with `@ts-ignore`, `@ts-expect-error`, or broad `any`.
- Do **not** change test files, snapshots, or test-only mocks to make production code compile.
- After **3** failed attempts, stop fixing in a loop: report remaining errors, full output, and what was tried.

## If blocked

Protected or out-of-scope files (see repo rules): ask for explicit approval before editing; do not bypass with hacks.
