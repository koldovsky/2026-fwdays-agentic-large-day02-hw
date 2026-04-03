---
applyTo: "packages/**/*.test.ts,packages/**/*.test.tsx"
---

# Test Conventions

## Context

Tests in this monorepo run via Vitest with jsdom, globals enabled, and a shared `setupTests.ts`. Consistent structure prevents flaky runs, hidden inter-test coupling, and confusing diffs during review. These rules keep tests deterministic, readable, and fast.

## Rule

- Use `describe` to group by module or behavior; nest when testing multiple methods of the same unit
- Name each case with the pattern `should <expected behavior> when <condition>` (e.g. `should return "?" when value is blank`)
- Follow **Arrange -> Act -> Assert** within every `it`/`test` block; keep exactly one logical assertion scenario per case
- Import test utilities from `../tests/test-utils` and helpers from `../tests/helpers/api` or `../tests/helpers/ui`; do not duplicate their logic
- Use `reseed()` from `@excalidraw/common` in `beforeEach` when the code under test depends on random IDs
- Call `unmountComponent()` and `localStorage.clear()` in `beforeEach` for component tests to guarantee isolation
- Mock only external boundaries (network, timers, filesystem, canvas); prefer `vi.spyOn` over manual stubs so originals are restorable
- Clear or restore every mock in `afterEach` / `beforeEach` (`vi.clearAllMocks()` or `.mockClear()`)
- Pin non-deterministic inputs: use `vi.useFakeTimers()` for dates/timers, cast literals for angles (`as Radians`), and seed randomness
- Use `import type { ... }` for type-only imports in test files
- Place test files next to source (`foo.test.ts`) or under a colocated `tests/` directory; mirror the source path
- NEVER commit `test.only`, `describe.only`, or `fit`; they silently skip the rest of the suite in CI
- DO NOT leave `.skip` without a `// REASON:` comment explaining why the test is disabled
- AVOID snapshot tests when a precise `toEqual` / `toBe` assertion is feasible; prefer snapshots only for large DOM or SVG output
- NEVER import from protected files (`renderer.ts`, `restore.ts`, `manager.ts`, `types.ts`) to build mocks; use the public API instead

## How to verify

1. Run tests for the changed package: `vitest run --reporter=verbose <path>` and confirm every case passes independently of execution order
2. Run `yarn test:app --watch=false` from the project root and confirm zero failures, no `.only` leaks, and no unjustified `.skip`

