---
name: codebase-explore
description: >-
  Explore and understand unfamiliar areas of the codebase by mapping key files,
  tracing data flow, and identifying dependencies. Use when the user asks to
  explore, investigate, or understand how a module or feature works.
---

# Skill: Codebase Explorer

## When to use

When you need to understand an unfamiliar area of the codebase.
Triggered by: "explore", "investigate", "how does X work?"

## Inputs

- Area of interest (module, feature, file pattern)

## Steps

1. Identify relevant directory/files using @folder or @codebase
2. Read README or top-level comments in the area
3. Map the key files and their responsibilities
4. Trace data flow: entry point → processing → output
5. Identify dependencies (imports from other packages)
6. Document findings in a summary

## Key Entry Points

Start exploration from these modules depending on the area:

- **State**: `packages/excalidraw/components/App.tsx` — owns `AppState`, wires `ActionManager`, `Scene`, `Store`
- **Elements**: `packages/element/src/Scene.ts` — element list, maps, `sceneNonce` for render invalidation
- **Actions**: `packages/excalidraw/actions/manager.tsx` — `ActionManager.executeAction()` dispatches all commands
- **Rendering**: `packages/excalidraw/renderer/` — `renderStaticScene`, `renderInteractiveScene`, `renderNewElementScene`
- **Scene logic**: `packages/excalidraw/scene/` — viewport, scroll, zoom, export, element selection queries

## Common Data Flows

- **User action**: input event → `App` → `ActionManager.executeAction()` → `ActionResult` → `App.syncActionResult` → React render → `Store.commit`
- **Rendering**: `Scene` mutation (bumps `sceneNonce`) → `Renderer.getRenderableElements` → `renderStaticScene` / `renderInteractiveScene` → Canvas 2D context
- **Element mutation**: always via `mutateElement()` from `@excalidraw/element` — never directly

## Outputs

- Summary: purpose, key files, data flow, dependencies
- List of related files for deeper investigation

## Safety

- READ-ONLY — do not modify any files during exploration
- Verify findings against actual code, not assumptions