# /review-code

Perform a thorough code review of the currently open file (or a file path provided as an argument).

## What to check

### Correctness
- Logic errors, off-by-one errors, null/undefined edge cases
- Async/await correctness — missing `await`, unhandled promise rejections
- TypeScript type safety — no implicit `any`, all branches type-correct

### Architecture
- Does this file respect package boundary rules? (no cross-package relative imports)
- Is the code in the right package / directory per `architecture.md`?
- Does it follow the dependency direction: `excalidraw-app → packages/excalidraw → packages/element → packages/common / packages/math`?

### Conventions
- Naming: PascalCase for types/components, camelCase for functions/variables, ALL_CAPS for constants
- React: functional components only, no conditional hooks
- CSS: CSS Modules only, no inline styles for static values
- Math: `Point` type used instead of `{ x, y }`

### Security
- No `dangerouslySetInnerHTML` without DOMPurify
- No secrets or API keys in source
- External JSON parsed defensively (schema validation)

### Performance
- No unnecessary allocations in hot paths
- `useMemo` / `useCallback` used where re-renders would be expensive
- No O(n²) algorithms where O(n) or O(n log n) is feasible

### Tests
- Is the new/changed code covered by tests?
- Are there any `test.only` or `it.only` left in test files?

## Output format

Return a structured review with sections:
1. **Summary** — one-paragraph overall impression
2. **Critical issues** — must fix before merge (bugs, security, broken types)
3. **Minor issues** — style, naming, missing tests
4. **Suggestions** — optional improvements

## Usage

```
/review-code
/review-code packages/math/src/point.ts
```
