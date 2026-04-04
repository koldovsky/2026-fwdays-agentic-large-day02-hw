---
name: repomix-reference-2026-fwdays-agentic-large-day02-hw
description: Reference codebase for 2026 Fwdays Agentic Large Day02 Hw. Use this skill when you need to understand the structure, implementation patterns, or code details of the 2026 Fwdays Agentic Large Day02 Hw project.
---

# 2026 Fwdays Agentic Large Day02 Hw Codebase Reference

**In git:** lightweight index only (`summary.md`, `project-structure.md`, `tech-stack.md`).  
**Not in git:** `references/files.md` — full file pack; generate locally when you need one searchable bundle (see below).

Approximate snapshot: see `references/summary.md` (file counts, languages, largest files).

## Overview

This workspace is the **Excalidraw monorepo** (Yarn workspaces). Use this skill when you need to:

- Understand project structure and file organization
- Find where specific functionality is implemented (editor vs hosted app vs shared packages)
- Read source code (prefer the live repository; optional local `files.md`)
- Search for code patterns or symbols across packages

### Where to look first

| Area | Path | Typical concerns |
|------|------|------------------|
| Embeddable editor | `packages/excalidraw/` | UI, `AppState`, actions, data layer, tests |
| Hosted app | `excalidraw-app/` | Vite shell, collab, share, Firebase/backend hooks |
| Element geometry & drawing | `packages/element/` | `renderElement`, bounds, collision, transforms |
| Other workspace packages | `packages/common/`, `packages/math/`, `packages/utils/` | Shared types, math, utilities |
| Examples | `examples/` | Next.js / script integrations |

The editor’s main implementation lives under **`packages/excalidraw/components/`** (including class-based `App.tsx`). Product shell and collaboration wiring live under **`excalidraw-app/`**.

## Files

| File | Contents |
|------|----------|
| `references/summary.md` | **Start here** — purpose, format, statistics |
| `references/project-structure.md` | Directory tree with line counts per file |
| `references/tech-stack.md` | Languages, frameworks, and dependencies |
| `references/files.md` | **Local only** — all file contents (`## File: <path>`); listed in `.gitignore` |

## Generate full dump (`files.md`)

From the repository root:

```bash
npx repomix --skill-output .cursor/skills/repomix-reference-2026-fwdays-agentic-large-day02-hw -f --skill-generate repomix-reference-2026-fwdays-agentic-large-day02-hw
```

That refreshes the whole skill output directory, including `files.md`. **Do not commit** `references/files.md` — it stays ignored. Commit updates to `summary.md`, `project-structure.md`, `tech-stack.md`, or this `SKILL.md` only when you intentionally refresh the lightweight index.

For day-to-day work, prefer searching the repo directly or using the **`codebase-explore`** skill instead of maintaining `files.md`.

## How to Use

### 1. Find file locations

Check `references/project-structure.md` for the directory tree. High-traffic roots often resemble:

```text
packages/excalidraw/
  components/App.tsx
  data/reconcile.ts
packages/element/src/
  renderElement.ts
  collision.ts
  bounds.ts
  shape.ts
excalidraw-app/
  collab/Collab.tsx
```

### 2. Read file contents

**Preferred:** open the path in the working tree.

**Optional:** after generating `files.md`, grep for:

```text
## File: packages/element/src/renderElement.ts
```

### 3. Search for code

**Preferred:** ripgrep from the repo root. Examples aligned with this codebase:

```bash
rg "renderElement" packages/element/src
```

```bash
rg "bindTextToContainer" packages/element/src
```

```bash
rg "reconcileElements" packages/excalidraw/data excalidraw-app
```

```bash
rg "handlePointer" packages/excalidraw/components/App.tsx
```

```bash
rg "mutateElement" packages/element packages/excalidraw
```

```bash
rg "isPointInElement" packages/element/src
```

**Optional:** grep `references/files.md` after local generation.

## Excalidraw-focused use cases

### Understanding element rendering

1. **Types:** `ExcalidrawElement` and related element types are re-exported through **`packages/excalidraw/types.ts`** (sourced from `@excalidraw/element`). Treat that file as the editor-facing type surface when tracing props and state.
2. **Draw path:** **`packages/element/src/renderElement.ts`** — `renderElement` and per–element-kind canvas / RoughJS output.
3. **Shape helpers:** **`packages/element/src/shape.ts`** — rough options, `ShapeCache`, and shared shape generation consumed by rendering.

Follow imports from `packages/excalidraw/` (scene/renderer and components) into `@excalidraw/element` to see call order.

### Debugging collision detection

1. **Hit-testing:** **`isPointInElement`** is defined in **`packages/element/src/collision.ts`** (point-in-element logic; also referenced from binding, eraser, and restore flows).
2. **Bounds geometry:** **`packages/element/src/bounds.ts`** — `getElementBounds`, `getCommonBounds`, `pointInsideBounds`, `aabbForElement`, etc. Use together with `collision.ts` when debugging selection, overlaps, or handle hit areas.

### Collaboration features

1. **Room UI and lifecycle:** **`excalidraw-app/collab/Collab.tsx`** and neighboring modules under **`excalidraw-app/collab/`**.
2. **Merging local vs remote elements:** **`packages/excalidraw/data/reconcile.ts`** — **`reconcileElements`**. The hosted app imports this via **`@excalidraw/excalidraw`** (e.g. **`excalidraw-app/data/firebase.ts`**). Grep `reconcileElements` under `excalidraw-app/` for wiring.

## Common use cases

**Understand a feature:**

1. Search `references/project-structure.md` for a directory or filename fragment (`collab`, `renderElement`, `actions`).
2. Read implementation files in the repo (or in generated `files.md`).
3. Trace imports with `rg` starting from the package root you identified.

**Debug an error:**

1. Grep the error message or symbol in the repo (or in `files.md` if present).

**Find all usages:**

1. Grep the symbol in the repo (or in `files.md` if present).

## Tips

- Use line counts in `references/project-structure.md` to estimate file complexity.
- With `files.md`, search the `## File:` pattern to jump between files.
- See `summary.md` for exclusions, format notes, and statistics.
- See `tech-stack.md` for languages, frameworks, and dependencies.
- For protected core modules (`packages/excalidraw/scene/Renderer.ts`, `data/restore.ts`, `actions/manager.tsx`, `types.ts`), follow repo rules: avoid casual edits; run full verification if you must change them.

---

This skill was generated by [Repomix](https://github.com/yamadashy/repomix). The full bundle `references/files.md` is intentionally **not** version-controlled.
