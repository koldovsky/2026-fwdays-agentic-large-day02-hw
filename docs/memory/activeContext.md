# Active Context

## Current objective

- Day 2 homework: agentic workflow with **rules**, **skills**, **commands**, optional **MCP**, and **Memory Bank** maintenance on this fork.

## In-scope focus

- Cursor rules under `.cursor/rules/` (including A/B validation documented in [rule-ab-validation.md](../day2/rule-ab-validation.md)).
- Skills under `.cursor/skills/` and catalog in `.cursor/SKILLS.md`.
- Slash commands under `.cursor/commands/`.
- Memory Bank under `docs/memory/` kept aligned with real repo state after substantive edits.

## Technical baseline (verify before relying)

- Monorepo layout and commands: see [AGENTS.md](../../AGENTS.md) and [techContext.md](./techContext.md).
- Editor constraints: custom `actionManager` state in core package (`AppState`), canvas rendering — details in `.cursor/rules/architecture.mdc`.

## Immediate next checks

- After code or script changes: run the checks suggested in AGENTS.md and update Memory Bank files that mention those areas.
- When coursework docs change (`docs/day2/*`), cross-link from here or [progress.md](./progress.md) if milestones shift.

## Related docs

- [Progress](./progress.md)
- [Decision Log](./decisionLog.md)
- [MCP notes](../day2/mcp.md)
- [Rule A/B validation](../day2/rule-ab-validation.md)
