---
description: "Element creation and mutation patterns for Excalidraw canvas elements"
globs: packages/element/**,packages/excalidraw/**
alwaysApply: false
---

# Element Patterns

## Creating Elements

Use factory functions from `@excalidraw/element` — never construct raw element objects:

```ts
import {
  newElement,
  newTextElement,
  newLinearElement,
  newArrowElement,
  newImageElement,
  newFrameElement,
} from "@excalidraw/element";

const rect = newElement({ type: "rectangle", x: 0, y: 0, width: 100, height: 100 });
const text = newTextElement({ x: 0, y: 0, text: "Hello", fontSize: 16 });
const arrow = newArrowElement({ x: 0, y: 0, points: [[0, 0], [100, 0]] });
```

Auto-generated on creation: `id`, `seed`, `version`, `versionNonce`, `updated`.

## Mutating Elements

Use `scene.mutateElement()` inside the app — never assign properties directly:

```ts
// correct
scene.mutateElement(element, elementsMap, { x: 100, y: 200 });

// correct — standalone (e.g. in collaboration layer)
mutateElement(element, elementsMap, { strokeColor: "#ff0000" });

// wrong — bypasses version tracking and re-renders
element.x = 100;
```

`id` and `updated` cannot be passed in updates — they are managed internally.

Every mutation auto-increments `version` and `versionNonce` and refreshes `updated`.

## Immutable Updates

When you need a new object rather than in-place mutation (e.g. for reducers or undo):

```ts
import { newElementWith } from "@excalidraw/element";

const updated = newElementWith(element, { opacity: 50 });
```

## Type Guards

Use type-narrowing helpers from `@excalidraw/element` before accessing subtype properties:

```ts
import {
  isTextElement,
  isLinearElement,
  isArrowElement,
  isImageElement,
  isFrameElement,
  isBindableElement,
  isBoundToContainer,
  isNonDeletedElement,
} from "@excalidraw/element";

if (isTextElement(el)) {
  console.log(el.fontSize); // safe
}
```

Never narrow by checking `element.type === "text"` manually — use the type guards.

## Filtering Elements

```ts
import { getNonDeletedElements, getVisibleElements } from "@excalidraw/element";

const visible = getNonDeletedElements(elements);
```

## Bindings

Arrows bind to elements via the binding system — do not set `boundElements` manually:

```ts
import { bindOrUnbindBindingElement, updateBoundElements } from "@excalidraw/element";

// After moving a container, propagate to bound text/arrows
updateBoundElements(container, elementsMap);
```

## How to Verify

```bash
yarn test:typecheck       # Readonly violations and wrong mutation patterns caught by tsc
yarn test                 # element mutation tests in packages/excalidraw/tests/
```

If you mutated an element directly (not via `mutateElement`), tsc will error on `Readonly` property assignment.

## Available Helpers (`packages/element/src/`)

| Module | Purpose |
|---|---|
| `bounds.ts` | Bounding box calculations |
| `align.ts` | Alignment operations |
| `transform.ts` | Rotate, scale |
| `duplicate.ts` | Element cloning |
| `groups.ts` | Grouping |
| `selection.ts` | Selection helpers |
| `zindex.ts` | Z-ordering |
| `textElement.ts` | Text sizing and wrapping |
| `binding.ts` | Arrow/element bindings |
