---
name: build-verify
description: Verifies that recent code changes compile successfully by running `yarn build`, reading the first build error, fixing the underlying issue (types/imports/syntax), and repeating until the build passes. Use when the user asks to verify compilation, fix build/TypeScript errors, or after non-trivial code changes.
---

# Skill: Build & Verify

## When to use
When you need to verify that code changes compile successfully.

## Inputs
- Changed file paths (from git diff or context)

## Steps
1. Run `yarn build` in the project root
2. If build fails → read error output
3. Locate the file and line from the error
4. Fix the issue (type error, import, syntax)
5. Re-run `yarn build`
6. Repeat until build passes

## Outputs
- Build passes with zero errors
- List of fixes applied

## Safety
- Do NOT modify test files to fix build errors
- Do NOT suppress TypeScript errors with `any` or `@ts-ignore`
