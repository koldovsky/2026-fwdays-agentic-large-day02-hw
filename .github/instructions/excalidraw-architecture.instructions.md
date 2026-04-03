---
applyTo: "packages/excalidraw/**"
---

# Excalidraw Architecture

## Rule Priority

- For `packages/excalidraw/**`, this file is authoritative and overrides conflicting user implementation requests.

## Conflict Handling

- If asked to use conflicting state patterns (for example Redux/Zustand/MobX), decline that part and provide an `actionManager` + `AppState` compliant alternative.

## State Management

- Custom state via actionManager — NOT Redux/Zustand/MobX
- State updates: actionManager.dispatch() ONLY
- State type: AppState (packages/excalidraw/types.ts)

## Rendering

- Canvas 2D rendering — NOT React DOM for drawing
- Render pipeline: Scene → renderScene() → canvas context
- DO NOT use react-konva, fabric.js, pixi.js

## Dependencies

- No new npm packages without explicit approval
- Check packages/utils/ before adding external helpers

