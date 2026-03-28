---
name: build-verify
description: Run `yarn build` at the repository root after code changes, fix compilation and type errors without shortcuts, and report PASS/FAIL with a list of fixes and the full build log. Use this skill whenever the user asks to build, verify the project, check compilation, ensure the app compiles, or fix build errors — and proactively after substantive edits to TypeScript, React, or package code where the build might break. Also use when the user says "does it compile", "run the build", or "CI failed on build".
---

# Build & verify

## Purpose

Confirm the project compiles via the root `yarn build` script, fix real source issues when it fails, and give a clear audit trail (status, fixes, full output).

## When to use

- User explicitly asks to build, verify compilation, or fix build failures.
- After changes that can affect compilation (types, imports, components, configs consumed by the build).

If the root `package.json` defines a different primary build command, use that instead of blindly running `yarn build` — but default is `yarn build` from the repo root.

## Inputs

- **Changed files** — from `git diff`, `git status`, or conversation context (helps scope fixes).
- **Working directory** — repository root (where `package.json` with the build script lives).

## Workflow

1. From the project root, run:

   ```bash
   yarn build
   ```

2. **If the build succeeds**  
   Report **PASS**, summarize what was verified, and list relevant changed files if known.

3. **If the build fails**  
   For each failure cycle (up to **3** total attempts including the first run):

   a. Parse the output: file path, line/column if given, error code or message.  
   b. Open the cited source file(s), not tests unless the error is genuinely in test-only code that blocks the build (rare for `yarn build`).  
   c. Fix the underlying issue: types, imports, syntax, missing exports, config references — using normal code changes.  
   d. Run `yarn build` again.  
   e. Stop early if the build passes.

4. **After 3 attempts**  
   If it still fails, report **FAIL**, list what you tried, paste or attach the **full** last build output, and hand off to the user — do not keep looping.

## Output format

Always include:

1. **Build status:** `PASS` or `FAIL`.
2. **Fixes applied** — bullet list (empty if none); each item should name file + what changed.
3. **Full build output** — the complete terminal output from the final `yarn build` run (success or failure).

## Safety and quality bar

- Do **not** silence errors with `@ts-ignore`, `@ts-expect-error` used to bypass real issues, or broad `any` to make the compiler happy.
- Do **not** change test files, snapshots, or test setup **only** to make a production build pass — fix production code or legitimate shared types instead.
- If a failure is in generated code, third-party types, or needs a policy decision, stop after 3 attempts and explain in the report.

## Why these rules

Shipping a green build matters, but masking errors erodes type safety and hides bugs. Short, honest failure reports after a bounded number of tries are better than endless hacks.
