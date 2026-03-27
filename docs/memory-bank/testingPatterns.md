# Testing Patterns

## Setup

- Framework: **Vitest 3** with `globals: true` (no imports needed for `describe`/`it`/`expect`)
- Environment: jsdom, setup via `setupTests.ts`
- Canvas: `vitest-canvas-mock`, IndexedDB: `fake-indexeddb/auto`

## File Location

- `packages/excalidraw/tests/*.test.ts[x]`
- Subdirs: `tests/data/`, `tests/scene/`, `tests/queries/`
- Component tests: colocated — `ComponentName.test.tsx`

## Key Helpers

```ts
// render — always from test-utils, not @testing-library/react
import { render, screen, fireEvent, waitFor } from "../test-utils";

// Element creation — never construct raw objects
import { API } from "../helpers/api";
API.createElement({ type: "rectangle", x: 0, y: 0, width: 100, height: 100 });
API.setElements([el]);
API.setAppState({ ... });
API.setSelectedElements([el]);

// Keyboard
import { Keyboard } from "../helpers/ui";
Keyboard.keyPress("Enter");
Keyboard.withModifierKeys({ ctrl: true }, () => Keyboard.keyPress("z"));
Keyboard.undo();

// Specialized mocks (tests/helpers/mocks.ts)
mockThrottleRAF()
mockHTMLImageElement(width, height)
mockMermaidToExcalidraw()
```

## Fixtures

`tests/fixtures/elementFixture.ts` — `rectangleFixture`, `ellipseFixture`, `diamondFixture`, `textFixture`

## Assertions

```ts
assertSelectedElements(el1, el2);
assertElements(actual, [{ type: "rectangle" }]);
checkpointHistory(history, "name");
expect(value).toBeNonNaNNumber();
expect(result).toMatchSnapshot(); // float-safe serializer
```

## Coverage Thresholds

Lines 60% · Branches 70% · Functions 63% · Statements 60%
