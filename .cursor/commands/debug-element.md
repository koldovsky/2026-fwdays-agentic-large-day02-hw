# /debug-element

Investigate unexpected behavior for a specific Excalidraw element type.

## Usage

```
/debug-element <elementType> <symptom>
```

Example: `/debug-element arrow "endpoint snapping ignored on second render"`

## Steps

1. Identify the element type file in `packages/element/src/`
2. Trace the render path: `Scene` → `renderScene()` → element-specific renderer
3. Check mutation path: where is `mutateElement()` called for this type?
4. Look for the symptom in these hotspots:
   - `packages/excalidraw/components/App.tsx` — pointer/mouse event handlers
   - `packages/element/src/linearElementEditor.ts` — for arrows/lines
   - `packages/excalidraw/snapping.ts` — for snap/align issues
   - `packages/excalidraw/scene/` — for scene-level state issues
5. Check if the affected code path touches any protected file (do-not-touch.mdc)
6. Reproduce with the minimal `AppState` + element config needed

## Output

- Root cause hypothesis with file:line reference
- Reproduction steps
- Suggested fix (or escalation if protected file is involved)

## Safety

- READ-ONLY investigation — do not modify files unless asked
- Do NOT add debug `console.log` to renderer hot paths
