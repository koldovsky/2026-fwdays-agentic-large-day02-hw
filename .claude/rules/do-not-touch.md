---
description: "Protected files that should not be modified"
globs: "packages/excalidraw/**"
alwaysApply: true
---

# Protected Files

NEVER modify these files without explicit approval:

- `packages/excalidraw/scene/renderer.ts` — render pipeline
- `packages/excalidraw/data/restore.ts` — file format compat
- `packages/excalidraw/actions/manager.ts` — action system
- `packages/excalidraw/types.ts` — core types

Changes to protected files require:

1. Full understanding of dependencies
2. Running complete test suite
3. Manual QA verification

## How to Verify

```bash
yarn test:all             # full suite must pass before and after
yarn test:typecheck       # no regressions in dependent types
```

If any of these fail after touching a protected file — revert immediately.