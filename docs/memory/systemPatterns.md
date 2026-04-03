# System Patterns

## Monorepo layering

- App shell (`excalidraw-app`) orchestrates lifecycle, persistence, and collaboration UX.
- Core editor (`packages/excalidraw`) owns editor state, rendering, and actions.
- Element, math, common, and utils packages hold shared primitives.

## State and rendering (core package)

- State flows through **`actionManager.dispatch()`** — not Redux, Zustand, or MobX.
- Canvas uses **Canvas 2D** (`renderScene` pipeline), not React DOM for drawing.
- Do not introduce alternate canvas stacks (for example `react-konva`) without explicit approval; see `.cursor/rules/architecture.mdc`.

## Stats / element properties UI

- **`ElementPropertiesPanel`** (`packages/excalidraw/components/Stats/ElementPropertiesPanel.tsx`) renders the collapsible *Element properties* block inside the Stats island (single- and multi-selection: position, dimensions, angle, font size, image crop helpers). Re-exported from `Stats/index.tsx`. Layout primitives **`StatsRow`** / **`StatsRows`** live in `stats-rows.tsx`.

## Scene model (high level)

- Scene state includes elements, `appState`, and file blobs; updates go through editor APIs (`updateScene`, `addFiles`, etc.).
- Persistence and multi-tab behavior live primarily in the app layer; collaboration changes sync and storage paths.

## Agent workflow patterns

- Prefer **scoped** `.mdc` rules (globs) over huge always-on rules.
- Use skills in `.cursor/skills/` for repeatable procedures; update Memory Bank after substantive outcomes.

## Related docs

- [Project Brief](./projectBrief.md)
- [Tech Context](./techContext.md)
- [Decision Log](./decisionLog.md)
- [.cursor/rules/architecture.mdc](../../.cursor/rules/architecture.mdc)
