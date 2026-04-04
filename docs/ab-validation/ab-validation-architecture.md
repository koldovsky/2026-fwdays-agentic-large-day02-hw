# A/B Validation of architecture.mdc rule

## Prompt
---
Create a component for element properties panel
---

## Results

### Result A. Rule Architecture is OFF
---
Exploring the codebase to find where UI components live and how element coordinates are exposed, then adding a component to display them.

import { getCommonBounds, getFlipAdjustedCropPosition, isImageElement } from "@excalidraw/element";
import { pointFrom, pointRotateRads, round } from "@excalidraw/math";
import type { ExcalidrawElement } from "@excalidraw/element/types";
/**
 * Top-left position shown in the properties panel (rotated bbox corner; for
 * multiple elements, the common bounds minimum).
 */
export const getDisplayCoordinates = (
  elements: readonly ExcalidrawElement[],
  croppingElementId: string | null,
): { x: number; y: number } | null => {
  if (elements.length === 0) {
    return null;
  }
@use "../css/variables.module" as *;
.excalidraw .element-coordinates {
  pointer-events: none;
  position: absolute;
  z-index: 1;
  bottom: 2.85rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.2rem 0.5rem;
  border-radius: var(--border-radius-md);
  border: 1px solid var(--button-gray-2);
  background: var(--island-bg-color);
  color: var(--text-primary-color);
import clsx from "clsx";
import { memo, useMemo } from "react";
import { getDisplayCoordinates } from "./elementCoordinates";
import "./ElementCoordinates.scss";
import type { ExcalidrawElement } from "@excalidraw/element/types";
export type ElementCoordinatesProps = {
  elements: readonly ExcalidrawElement[];
  croppingElementId: string | null;
  className?: string;
};
export const ElementCoordinates = memo(
import { newElement } from "@excalidraw/element";
import { describe, expect, it } from "vitest";
import { getDisplayCoordinates } from "./elementCoordinates";
describe("getDisplayCoordinates", () => {
  it("returns null for empty selection", () => {
    expect(getDisplayCoordinates([], null)).toBeNull();
  });
  it("returns top-left for a single unrotated rectangle", () => {
    const el = newElement({
      type: "rectangle",
      x: 12,
      y: 34,
      width: 50,
import { Stats } from "./Stats";
import { ElementCoordinates } from "./ElementCoordinates";
import ElementLinkDialog from "./ElementLinkDialog";
Resolving a Windows case-sensitivity clash between elementCoordinates.ts and ElementCoordinates.tsx by renaming the utility file to displayCoordinates.ts.

Reverting unintended yarn fix changes to unrelated docs while keeping our feature files.

Here’s what was added.

ElementCoordinates (read-only X / Y)
packages/excalidraw/components/ElementCoordinates.tsx — Renders X and Y with role="status" and aria-live="polite".
packages/excalidraw/components/displayCoordinates.ts — getDisplayCoordinates(elements, croppingElementId) matches Stats behavior: rotated top-left for one element (and crop handling when relevant), getCommonBounds minimum for multiple, null when nothing is selected.
packages/excalidraw/components/ElementCoordinates.scss — Small island-style bar, bottom-center, pointer-events: none so it doesn’t block the canvas.
Wiring
packages/excalidraw/components/LayerUI.tsx — When there is a selection, not in view mode, zen mode, or the element-link dialog, the bar is shown (desktop shell only; same branch as the main footer).
Public API
packages/excalidraw/index.tsx — Exports ElementCoordinates and getDisplayCoordinates.
Tests
packages/excalidraw/components/displayCoordinates.test.ts — Covers empty selection, one rectangle, and multi-select bounds.
Note: On Windows, the util file is named displayCoordinates.ts (not elementCoordinates.ts) so it doesn’t clash with ElementCoordinates.tsx under case-insensitive paths.

docs/memory-bank/activeContext.md — Short note about this feature.

To try it: run the app, select a shape — you should see X … · Y … centered just above the footer.
---


### Result B. Rule Architecture is ON

#### Result B. Summary
---
Exploring the codebase to find where UI components live and how selected elements expose coordinates.

Checking Stats styling and whether we should integrate the new component or export it for reuse.

Adding a shared getElementDisplayCoordinates helper (matching Position logic), a presentational ElementCoordinates component, and refactoring Position to use the helper.

import { pointFrom, pointRotateRads } from "@excalidraw/math";
import { pointFrom, pointRotateRads, round } from "@excalidraw/math";
  getBoundTextElement,
  getFlipAdjustedCropPosition,
  isBindingElement,
} from "@excalidraw/element";
import { isImageElement } from "@excalidraw/element";
import { isFrameLikeElement } from "@excalidraw/element";
/** Canvas top-left coordinates shown in the stats panel (rotated bbox; crop mode uses crop space). */
export const getElementDisplayCoordinates = (
  element: ExcalidrawElement,
  appState: AppState,
): { x: number; y: number } => {
  const [topLeftX, topLeftY] = pointRotateRads(
    pointFrom(element.x, element.y),
    pointFrom(element.x + element.width / 2, element.y + element.height / 2),
    element.angle,
  );
  let x = round(topLeftX, 2);
  let y = round(topLeftY, 2);
  if (
    appState.croppingElementId === element.id &&
import clsx from "clsx";
import type { ExcalidrawElement } from "@excalidraw/element/types";
import type { AppState } from "../../types";
import { getElementDisplayCoordinates } from "./utils";
export type ElementCoordinatesProps = {
  element: ExcalidrawElement;
  appState: AppState;
  className?: string;
};
/**
 * Read-only X/Y for the selected element (same numbers as the stats position inputs).
import { clamp, pointFrom, pointRotateRads, round } from "@excalidraw/math";
import { clamp, pointFrom, pointRotateRads } from "@excalidraw/math";
import {
  getFlipAdjustedCropPosition,
  getUncroppedWidthAndHeight,
} from "@excalidraw/element";
import { getUncroppedWidthAndHeight } from "@excalidraw/element";
import { isImageElement } from "@excalidraw/element";
Here is what was added.

ElementCoordinates (packages/excalidraw/components/Stats/ElementCoordinates.tsx)
Read-only X / Y row using the same layout classes as the stats panel (exc-stats__row, four columns: labels and values). It includes data-testid="element-coordinates" for tests.

getElementDisplayCoordinates (packages/excalidraw/components/Stats/utils.ts)
Shared helper for the canvas top-left numbers the stats panel uses: rotated bounding box, and in image crop mode the flip-adjusted crop position (same logic that used to live only in Position.tsx).

Refactor
Position.tsx now uses getElementDisplayCoordinates so the editable inputs and any read-only UI stay in sync.

Public API (packages/excalidraw/index.tsx)
export {
  Stats,
  ElementCoordinates,
  getElementDisplayCoordinates,
} from "./components/Stats";
Usage
Use it anywhere you have a single ExcalidrawElement and AppState (for example renderCustomStats):

<ElementCoordinates element={element} appState={appState} />
Optional className is merged with exc-stats__row.

Tests
stats.test.tsx includes a case for getElementDisplayCoordinates on an unrotated rectangle. yarn test:typecheck and that test both pass.

docs/memory-bank/activeContext.md is updated with a short note about these exports.
---

## Conclusion

With **architecture.mdc** on, the assistant matched Excalidraw’s state shape and Stats module layout; with it off, it still avoided global stores but picked a parallel LayerUI overlay and duplicated geometry logic. The rule’s value here is steering integration toward `AppState` and colocated Stats code rather than mandating `actionManager` calls inside a presentational component.
