---
name: build-verify
description: Runs yarn build at the project root after code changes, fixes compilation errors without ts-ignore or test hacks, and reports status with fixes and full output. Use when the user asks to build, verify, or check compilation, or after edits that might affect compilation.
---

# Skill: Build & Verify

## When to use

After making code changes that might affect compilation.
Triggered by: "build", "verify", "check compilation".

## Inputs

- Changed files (from git diff or conversation context)

## Steps

1. **Triage (Excalidraw monorepo)** before fixing blindly:
   - **Boundaries:** Confirm edits stay in the right workspace (`packages/*`, `excalidraw-app/`) and respect existing import boundaries (editor core vs app shell).
   - **TypeScript:** Watch for strict-TS issues common here: missing generics on hooks/helpers, implicit `any`, DOM/lib types vs jsdom, and broken re-exports across packages.
   - **i18n:** If you touched user-visible strings, check `packages/excalidraw/locales/en.json` (valid JSON, keys added where needed); run or review `yarn locales-coverage` / locale scripts if your change expects new keys and CI enforces coverage.
   - **Tests:** For `packages/excalidraw` changes, run targeted tests (`yarn test --watch=false path/to/Component.test.tsx`) when the failure is behavioral; full `yarn test --watch=false` before merge when shared render/state paths change.
2. Run `yarn build` in the project root — primary signal is **Vite app build**; package failures often surface as `packages/excalidraw` or `esbuild` output in the same log.
3. If build succeeds → report success, list changed files.
4. If build fails:
   a. Read error output — note file, line, and rule (`tsc`, Vite, ESLint from `vite-plugin-checker` if enabled).
   b. Cross-check **Problems** / `tsserver` in the IDE and ESLint on the reported path.
   c. Open the file at the error line; fix the issue (types, imports, syntax, missing exports).
   d. Re-run `yarn build`.
   e. Repeat until the build passes (**cap at 3 attempts**); if still failing, stop and report with the last full log and suspected root cause.

## Outputs

- Build status: PASS / FAIL
- List of fixes applied (if any)
- Full build output

## Safety

- Do NOT fix errors by adding `@ts-ignore` or `any`
- Do NOT modify test files to fix build errors
- If 3 attempts fail — stop and report to user
