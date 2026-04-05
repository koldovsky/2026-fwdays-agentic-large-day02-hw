---
name: codebase-explore
description: Read-only exploration of unfamiliar code—maps directories, responsibilities, data flow, and cross-package dependencies. Use when the user asks to explore, investigate, or how something works in the codebase.
---

# Skill: Codebase Explorer

## When to use

When you need to understand an unfamiliar area of the Excalidraw monorepo.
Triggered by: "explore", "investigate", "how does X work?"

## Inputs

- Area of interest (module, feature, file pattern)

## Steps

1. **Library surface:** Start at `packages/excalidraw/index.tsx` (public API) and `packages/excalidraw/components/App.tsx` (editor shell, canvas, lifecycle).
2. **Scene model:** Inspect `packages/excalidraw/scene/` — `Renderer.ts` (memoised `getRenderableElements`), scroll/zoom/export helpers, `types.ts`.
3. **Elements (shared):** Inspect `packages/element/src/` for geometry, bindings, linear editors, and type guards (e.g. `is*Element`, `newElement`).
4. **Actions:** Inspect `packages/excalidraw/actions/` — action creators, `actionManager` dispatch, and how they mutate `AppState` / elements.
5. **Persistence / import:** Inspect `packages/excalidraw/data/restore.ts` and related data modules for JSON / `.excalidraw` handling (do not treat user files as trusted until parsed).
6. **Render pipeline:** Read `packages/excalidraw/renderer/staticScene.ts` and `packages/excalidraw/renderer/interactiveScene.ts` plus call sites in `components/canvases/`.
7. **State:** Trace `AppState`, element lists, and history through `types.ts`, `appState.ts`, and reducer/history modules referenced from `App.tsx`.
8. **Dataflow template:** user event → `actions/*` → state mutation (elements / `AppState` / history) → `scene/Renderer` + `renderStaticScene` / `renderInteractiveScene` → canvases; persistence via scene JSON, `localStorage`, or collab/sync modules under app or data layers.
9. Map imports across `packages/common`, `packages/element`, `packages/utils`, and `excalidraw-app/` for app-only behavior.
10. Document findings in a summary (purpose, key files, symbols checked, persistence/sync touchpoints).

## Outputs

- Summary: purpose, key files, data flow, dependencies
- List of related files for deeper investigation

## Safety

- READ-ONLY — do not modify any files during exploration
- Verify findings against actual code, not assumptions
