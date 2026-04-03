---
description: Testing rules and standards for Excalidraw
globs: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx"]
alwaysApply: false
---

# Testing Rules

## Framework & Environment

- Use **Vitest** (already configured in the monorepo). Do not introduce Jest or other frameworks.
- Test environment is `jsdom` — browser APIs are available but DOM rendering should use `@testing-library/react`.
- Test files must be co-located with the source file they test, using the `.test.ts` / `.test.tsx` suffix.

## What to Test

- Test **behavior**, not implementation details (avoid testing private functions directly).
- Every new utility function in `packages/` must have unit tests.
- React components: test user interactions and rendered output, not internal state.
- Geometry / math functions: test edge cases (zero, negative, very large values).

## Test Quality

- Each test must have a single, clear assertion goal.
- Avoid test interdependence — each `it()` / `test()` must be self-contained.
- Do NOT mock internal packages; test the real implementation.
- Mock only external I/O: network calls, Firebase, browser APIs (`localStorage`, `window.open`).
- Use `vi.fn()` for spy/mock; restore mocks in `afterEach`.

## Running Tests

```bash
# All unit tests
yarn test:app

# Watch mode (during development)
yarn test:app --watch

# Single file
yarn test:app path/to/file.test.ts
```

## How to verify

1. Run `yarn test:app` — must pass with zero failures.
2. New code paths must be covered: run `yarn test:app --coverage` and confirm coverage does not decrease.
3. No `test.only` or `it.only` left in committed code — run `grep -r "\.only(" packages/ excalidraw-app/` before committing.
