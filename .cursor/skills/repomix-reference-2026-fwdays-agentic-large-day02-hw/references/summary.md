This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# Summary

## Purpose

This is a reference codebase organized into multiple files for AI consumption.
It is designed to be easily searchable using grep and other text-based tools.

## File Structure

This skill contains the following reference files:

| File | Contents |
|------|----------|
| `project-structure.md` | Directory tree with line counts per file |
| `files.md` | **Not in git** — all file contents (search with `## File: <path>`); run Repomix locally (see `../SKILL.md`) |
| `tech-stack.md` | Languages, frameworks, and dependencies |
| `summary.md` | This file - purpose and format explanation |

## Excalidraw Architecture Map

Pointers for navigating this fork (library vs app, canvas vs elements). Use these when grepping the reference tree or the live repo.

- **`packages/excalidraw/components/App.tsx`** — Core editor as a class component: wires the canvas UI, top-level render and update loop, and most input handling into scene/actions. Start here for how the editor mounts the canvas and delegates to renderers.
- **`excalidraw-app/App.tsx`** — Application shell for the hosted product: composes `@excalidraw/excalidraw`, routing, and app-only UI (not the low-level canvas implementation).
- **`packages/element/src/`** — Shared element system: geometry and mutations. Notable files: **`binding.ts`** (bind arrows/lines to shapes), **`linearElementEditor.ts`** (polyline/line editing, point drag, hit-testing along segments), **`elbowArrow.ts`** (orthogonal/elbow arrow paths). Prefer this package for line/arrow correctness before changing `App.tsx`.
- **`packages/excalidraw/renderer/interactiveScene.ts`** — Interactive canvas pass: selection outlines, handles, and other UI drawn on the canvas; composes with static scene rendering. Pair with `App.tsx` when debugging what actually hits the canvas bitmap.
- **`excalidraw-app/collab/Collab.tsx`** — Live collaboration entry for the hosted app (sync, presence, room wiring). The library ships embed UI under **`packages/excalidraw/components/live-collaboration/`** (e.g. collaboration triggers), not a `packages/excalidraw/collab/Collab.tsx` file.
- **Large or specialized files** — **`packages/excalidraw/fonts/ComicShanns/*.sfd`** are font sources (glyph work, not typical scene bugs). **`packages/excalidraw/components/icons.tsx`** aggregates SVG icon components for the UI. **`packages/excalidraw/subset/woff2/woff2-bindings.ts`** is bulky font/subsetting glue (text rendering pipeline). **`packages/excalidraw/tests/history.test.tsx`** is a long integration suite for undo/redo and history.

**Where to start debugging:** line/point collision, bindings, and polyline edits → **`linearElementEditor.ts`** / **`binding.ts`**; what is drawn on the canvas and how layers combine → **`App.tsx`** and **`interactiveScene.ts`** (plus sibling render modules under `packages/excalidraw/renderer/`).

## Version control

- **`files.md`** is **gitignored**: it duplicates the whole tree and goes stale quickly. Generate it on demand with Repomix (see `SKILL.md` in this skill folder).
- **Committed metadata:** `summary.md`, `project-structure.md`, `tech-stack.md`, and `SKILL.md` stay small and reviewable; refresh them when you intentionally update the index.

## Usage Guidelines

- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes

- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

## Statistics

937 files | 245,460 lines

| Language | Files | Lines |
|----------|------:|------:|
| TypeScript | 312 | 82,356 |
| TypeScript (TSX) | 289 | 84,621 |
| JSON | 91 | 41,932 |
| SCSS | 82 | 9,549 |
| Markdown | 35 | 6,061 |
| MDX | 33 | 3,628 |
| JavaScript | 25 | 3,115 |
| No Extension | 21 | 266 |
| YAML | 14 | 309 |
| SVG | 13 | 85 |
| Other | 22 | 13,538 |

**Largest files:**
- `packages/excalidraw/components/App.tsx` (12,818 lines)
- `packages/excalidraw/fonts/ComicShanns/ComicShanns-Regular.sfd` (12,222 lines)
- `packages/excalidraw/tests/history.test.tsx` (5,308 lines)
- `packages/excalidraw/subset/woff2/woff2-bindings.ts` (4,050 lines)
- `packages/element/src/binding.ts` (2,941 lines)
- `packages/element/src/linearElementEditor.ts` (2,508 lines)
- `packages/excalidraw/components/icons.tsx` (2,495 lines)
- `packages/excalidraw/CHANGELOG.md` (2,467 lines)
- `packages/element/src/elbowArrow.ts` (2,310 lines)
- `packages/excalidraw/renderer/interactiveScene.ts` (2,090 lines)