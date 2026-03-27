---
name: test-runner
description: Runs the project's test suite, interprets failures, and applies minimal fixes to restore passing tests. Use when the user asks to run tests, check tests, or investigate failing test output.
---

# Skill: Test Runner

## When to use
When you need to run and analyze test results.

## Inputs
- Changed file paths (if available)
- Test command (default: `yarn test`)
- Any failing test output (if already provided)

## Steps
1. Run `yarn test` in the project root
2. If tests fail:
   - Focus on the first failure (or smallest set of root-cause failures)
   - Identify the failing spec, error message, and stack trace location
3. Map failure to code:
   - If caused by recent changes, prioritize those files
   - Otherwise, trace from the failing assertion to the underlying behavior
4. Fix the underlying issue (logic, types, async timing, mocks/fixtures)
5. Re-run `yarn test`
6. Repeat until tests pass

## Outputs
- Tests pass with zero failures
- List of fixes applied (files changed + brief reason)

## Safety
- Do NOT weaken tests (no removing assertions / skipping tests) to make them pass
- Do NOT suppress TypeScript errors with `any` or `@ts-ignore`
- Prefer minimal fixes over broad refactors
