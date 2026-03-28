# Code Review Checklist

Review the current changes against Excalidraw project standards. Analyze staged or recently changed files and check each item below.

## Instructions

Run the following checks and report PASS/FAIL for each category:

### TypeScript & Code Quality
- [ ] No `any` types or `@ts-ignore` comments added
- [ ] Type-only imports use `import type { X }` syntax
- [ ] Named exports only (no `export default`)
- [ ] Functional components with hooks (no class components)
- [ ] Props interfaces named `{ComponentName}Props`

### Security
- [ ] No `innerHTML`, `dangerouslySetInnerHTML`, or `eval()` usage
- [ ] URLs sanitized via `@excalidraw/common` helpers (`normalizeLink`, `toValidURL`)
- [ ] No direct `@braintree/sanitize-url` imports (use common wrapper)
- [ ] No `new Function()` or string-based `setTimeout`

### Architecture
- [ ] No new npm dependencies added without justification
- [ ] State management uses `editor-jotai` (not direct `jotai` import)
- [ ] No Redux/Zustand/MobX introduced
- [ ] Canvas rendering stays in Canvas 2D (no react-konva, fabric.js, pixi.js)

### Protected Files
- [ ] None of these files modified without approval: `renderer.ts`, `restore.ts`, `manager.ts`, `types.ts`
- [ ] If modified: full test suite verified and QA completed

### Styling
- [ ] SCSS scoped under `.excalidraw` root selector
- [ ] BEM naming with `.excalidraw-` or `.exc-` prefix
- [ ] Colors use CSS custom properties, not hardcoded hex/rgb values

### Testing
- [ ] New features have accompanying tests
- [ ] Tests use Vitest APIs (`vi.fn()`, not `jest.fn()`)
- [ ] `yarn test:typecheck` passes
- [ ] `yarn test:code` passes with zero warnings

### Imports
- [ ] No barrel imports inside `packages/excalidraw/`
- [ ] Import order follows ESLint config (builtin > external > @excalidraw > internal > types)
- [ ] Cross-package imports use `@excalidraw/*` aliases

## Output

For each category report:
- **PASS** — all checks satisfied
- **FAIL** — list specific violations with file paths and line numbers
- Suggest concrete fixes for each failure
