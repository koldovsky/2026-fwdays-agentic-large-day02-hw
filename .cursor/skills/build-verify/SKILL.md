---
name: build-verify
description: >-
  After code changes, run yarn build at repo root, parse failures, fix compile issues
  without ts-ignore hacks or weakening tests. Repeat until build passes.
---

# Skill: Build & Verify

## When to use

- After edits that might break TypeScript or bundling.
- When the user says: build, compile, verify, green build.

## Inputs

- Changed file paths (from `git diff` or chat context).
- Optional: scope (app-only vs whole monorepo).

## Steps

1. From repository root, run `yarn build`.
2. If success: report success and summarize changed areas verified.
3. If failure:
   1. Read the error output; note file path and line.
   2. Open the file at the reported location; fix root cause (types, imports, syntax).
   3. Avoid `@ts-ignore` and avoid weakening unrelated types with `any`.
   4. Re-run `yarn build` until it passes.

## Outputs

- `yarn build` passing with zero errors.
- Short list of fixes applied (files + issue summary).

## Safety

- Do not delete or disable tests to mask build failures unless the user explicitly requests test removal as out of scope.
- Do not modify protected files from `.cursor/rules/do-not-touch.mdc` without explicit approval and a validation plan.
