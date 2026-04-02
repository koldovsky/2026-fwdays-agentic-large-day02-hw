# Memory Bank

This folder stores persistent project context so future work stays consistent and fast.

## Pattern

- Keep short, dated notes about decisions and changes.
- Write for future contributors and AI agents.
- Prefer factual updates over long narratives.

## Update Rule

Update the memory bank after each project change.

Project changes include:

- code changes
- refactors
- architecture decisions
- dependency changes
- config changes
- docs/process updates
- test strategy changes

## Suggested Entry Format

Use one dated section per update:

```md
## YYYY-MM-DD

- Change:
- Reason:
- Impact:
- Follow-up:
```

## 2026-03-26

- Change: Added `ElementPropertiesPanel` component and moved the full selected element properties/actions UI rendering into it; `SelectedShapeActions` now delegates to this component.
- Reason: Create a dedicated, reusable component for the element properties panel and reduce complexity inside `Actions.tsx`.
- Impact: Desktop/full properties panel behavior remains the same while code ownership is clearer and easier to evolve.
- Follow-up: Reuse this component in other panel entry points if more properties flows need consistent rendering.

## 2026-03-26

- Change: Added project skill at `.cursor/skills/build-verify/SKILL.md` for build/compilation verification workflows.
- Reason: Standardize how build verification is run and reported after code changes, including iterative compile-error fixes.
- Impact: Agents can consistently run `yarn build`, apply safe compile fixes, and report PASS/FAIL with full output and fixes.
- Follow-up: Extend with optional script helpers only if build workflow becomes more complex across packages.

## 2026-03-26

- Change: Added project skill at `.cursor/skills/codebase-explorer/SKILL.md` to standardize read-only codebase exploration.
- Reason: Capture a repeatable workflow for understanding unfamiliar modules, tracing data flow, and identifying cross-package dependencies.
- Impact: Exploration requests now produce consistent summaries (purpose, key files, data flow, dependencies) plus related files for deeper investigation.
- Follow-up: Add domain-specific exploration checklists if recurring areas need deeper, specialized analysis.

## 2026-03-26

- Change: Added project skill at `.cursor/skills/memory-bank-update/SKILL.md` for updating memory bank documentation after project changes.
- Reason: Standardize how memory bank updates are triggered, scoped, and verified against actual code and recent diffs.
- Impact: Agents now have a consistent workflow to keep project context documentation accurate and current.
- Follow-up: If memory bank files are split beyond `README.md`, update this skill to map responsibilities to those new files.
