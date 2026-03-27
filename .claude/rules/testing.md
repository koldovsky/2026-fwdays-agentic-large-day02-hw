---
description: "Testing conventions for the Excalidraw monorepo"
globs: packages/excalidraw/tests/**
alwaysApply: false
---

# Testing Conventions

## Framework & Environment

- **Vitest** 3.0 with `globals: true` — no need to import `describe`/`it`/`expect`
- Environment: jsdom
- Setup file: `setupTests.ts` (root level)
- Canvas: mocked via `vitest-canvas-mock`
- IndexedDB: mocked via `fake-indexeddb/auto`

## File Location & Naming

- Test files: `*.test.ts[x]` (not `.spec.ts`)
- Main test directory: `packages/excalidraw/tests/`
- Feature subdirectories: `tests/data/`, `tests/scene/`, `tests/queries/`
- Components tests: colocated alongside source (`ComponentName.test.tsx`)

## Custom render

Always import `render` from `../test-utils`, not from `@testing-library/react`:

```ts
import { render, screen, fireEvent, waitFor } from "../test-utils";
```

`render` wraps the app, initializes LocalStorage, and auto-waits for app init.
Canvas and interactive canvas are accessible via `GlobalTestState.canvas` / `GlobalTestState.interactiveCanvas`.

## Element & State Creation

Use `API` helpers from `tests/helpers/api.ts` — do not construct raw element objects:

```ts
import { API } from "../helpers/api";

const el = API.createElement({ type: "rectangle", x: 10, y: 20, width: 100, height: 50 });
API.setElements([el]);
API.setAppState({ ...state });
API.setSelectedElements([el]);
```

For pre-defined fixtures: `tests/fixtures/elementFixture.ts` (`rectangleFixture`, `ellipseFixture`, etc.).

## Keyboard & UI Interaction

Use helpers from `tests/helpers/ui.ts` and `tests/helpers/api.ts`:

```ts
import { Keyboard, UI } from "../helpers/ui";

Keyboard.keyPress("Enter");
Keyboard.withModifierKeys({ ctrl: true }, () => Keyboard.keyPress("z"));
Keyboard.undo();
Keyboard.redo();
```

For menus/popovers: `toggleMenu(container)`, `togglePopover(label)`.

## Mocking

```ts
// Module mock with partial override
vi.mock("@excalidraw/common", async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, someExport: vi.fn() };
});

// Spy
const spy = vi.spyOn(module, "fn");
spy.mockImplementation((arg) => value);
spy.mockResolvedValue(result);
spy.mockRestore(); // restore in afterEach

// Global stub
vi.stubGlobal("Image", class extends Image { ... });
```

Specialized mocks from `tests/helpers/mocks.ts`:
- `mockThrottleRAF()` — synchronous RAF for deterministic tests
- `mockHTMLImageElement(width, height)` — single image mock
- `mockMultipleHTMLImageElements(sizes)` — sequential image sizes
- `mockMermaidToExcalidraw()` — mermaid diagram parsing

## Assertions

```ts
// Custom assertion helpers
assertSelectedElements(el1, el2);
assertElements(actualElements, [{ type: "rectangle", x: 10 }]);
checkpointHistory(history, "snapshot-name");

// Custom matcher
expect(value).toBeNonNaNNumber();

// Snapshots — floating-point safe (serializer rounds to .toFixed(5))
expect(result).toMatchSnapshot();
```

## Custom Queries

```ts
// Get toolbar tool by name
const { getByToolName } = render(...);
getByToolName("rectangle");

// Text editor
import { getTextEditor, updateTextEditor } from "../queries/dom";
const editor = await getTextEditor();
await updateTextEditor(editor, "hello");
```

## Test Structure

```ts
describe("featureName", () => {
  describe("specific case", () => {
    it("should ...", async () => {
      // arrange
      const el = API.createElement({ type: "rectangle" });
      API.setElements([el]);

      // act
      fireEvent.click(screen.getByTestId("..."));
      await waitFor(() => {
        // assert
        expect(API.getSelectedElement()).toMatchObject({ type: "rectangle" });
      });
    });
  });
});
```

Use `it` (not `test`). Async tests require `async/await` + `waitFor` for DOM updates.

For long operations (e.g. font loading, export): pass explicit timeout as third argument:
```ts
it("loads CJK font", async () => { ... }, 30_000);
```

## Coverage Thresholds

| Metric     | Threshold |
|------------|-----------|
| Lines      | 60%       |
| Branches   | 70%       |
| Functions  | 63%       |
| Statements | 60%       |

Run coverage: `yarn test:coverage`

## How to Verify

```bash
yarn test                 # run all tests
yarn test:coverage        # check coverage thresholds are met
yarn test:update          # update snapshots after intentional changes
yarn test:all             # full check: typecheck + lint + tests
```
