---
description: "Review the selected or current file against all project rules and flag violations"
---

Review **$SELECTION** (or the current file if no selection) against the Excalidraw project rules. Report violations grouped by rule, with file path and line number for each finding.

## Checklist

### Architecture (`architecture.mdc`)
- [ ] No imports of `redux`, `zustand`, `mobx`, `react-konva`, `fabric`, `pixi`
- [ ] State mutations only via `actionManager.dispatch()` / `ActionResult` — no direct `appState` field assignments
- [ ] Canvas rendering only — no React DOM used for drawing primitives

### Conventions (`conventions.mdc`)
- [ ] Functional components only (no class components outside `App` and `Collab`)
- [ ] Props typed as `type $NameProps`, not `interface`
- [ ] Named exports only — no `export default`
- [ ] No `: any` or `@ts-ignore` without justification comment
- [ ] File name is kebab-case; component filename is PascalCase

### Security (`security.mdc`)
- [ ] No raw `innerHTML` / `outerHTML` assignment from user-supplied strings
- [ ] No `dangerouslySetInnerHTML` with external data
- [ ] URLs go through `normalizeLink()` or `toValidURL()` before use
- [ ] No hardcoded secrets or Firebase credentials

### Collaboration (`collab-data-flow.mdc`) — if file is in `excalidraw-app/collab/` or `excalidraw-app/data/`
- [ ] All `updateScene()` calls from remote data use `captureUpdate: CaptureUpdateAction.NEVER`
- [ ] No raw socket emits outside `_broadcastSocketData()`
- [ ] Remote elements processed through `_reconcileElements()` before applying to scene
- [ ] `roomKey` never logged, stored in localStorage, or sent in request body

### Protected files (`do-not-touch.mdc`)
- [ ] No edits to `renderer.ts`, `restore.ts`, `manager.ts`, or `types.ts` without explicit approval noted in the PR

## Output format

For each violation found:
```
[RULE] <rule-name> | <file>:<line> — <description of violation>
```

If no violations are found, state: **✅ No rule violations found.**
