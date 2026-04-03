# Memory Bank

Human- and agent-readable project context. It complements `AGENTS.md` and `.cursor/rules/` by recording **durable facts**, **current objectives**, and **decisions** in one place.

## Files

| File | Purpose |
|------|---------|
| [projectBrief.md](./projectBrief.md) | What the repo is, why it exists, top-level shape. |
| [activeContext.md](./activeContext.md) | Current objective, branch focus, immediate next steps. |
| [progress.md](./progress.md) | Checklists and milestone status. |
| [techContext.md](./techContext.md) | Stack, workspaces, verified commands, tooling risks. |
| [systemPatterns.md](./systemPatterns.md) | Architecture and behavior patterns agents must respect. |
| [productContext.md](./productContext.md) | Product intent, user goals, boundaries. |
| [decisionLog.md](./decisionLog.md) | Non-obvious behaviors, tradeoffs, and doc gaps. |

## Keep the Memory Bank current

After **meaningful** project changes (features, refactors, dependency or script changes, new docs under `docs/`, rule/skill updates), agents and humans must:

1. Read `.cursor/skills/memory-bank-update/SKILL.md` and follow it.
2. Update every file where facts became stale (not only `activeContext.md`).
3. Prefer **verifiable** statements: confirm paths and scripts against the repo (for example root `package.json`), never guess versions.
4. Edit the **Last synced** line below when you finish a maintenance pass for a given change-set.

**Last synced:** 2026-04-03 (ElementPropertiesPanel extracted in Stats UI).

## Related

- [AGENTS.md](../../AGENTS.md) — structure, workflow, commands.
- [docs/day2/](../day2/) — Day 2 coursework notes (MCP, rule A/B validation).
- `.cursor/rules/*.mdc` — enforced constraints by path.
