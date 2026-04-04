# Memory Bank

The Memory Bank (`docs/memory-bank/`) is the persistent project context that survives across sessions. Because agents lose context between conversations, the Memory Bank is the single source of truth for understanding project state, decisions, and progress.

## Core Principle

**Read before working. Update after changing.**

## Memory Bank Files

| File | Purpose | Update when… |
|------|---------|--------------|
| `projectbrief.md` | Repository overview, tech stack, structure, dependency graph | Repo structure or stack changes |
| `productContext.md` | Users, UX goals, product scenarios, constraints | Product behavior or UX changes |
| `systemPatterns.md` | Architecture of `packages/excalidraw`, state management, action system, data layer | Internal architecture changes |
| `techContext.md` | Tooling, build commands, CI, deployment, testing setup | Dependencies, scripts, or infra changes |
| `activeContext.md` | Current focus, active work areas, next steps | Every session or priority shift |
| `progress.md` | What exists today — implementation status tables | Features added, removed, or changed |
| `decisionLog.md` | Key decisions, undocumented behaviors, HACKs/FIXMEs | Architectural decisions made or behaviors discovered |

## Workflow

**At the start of every session:**

1. Read all Memory Bank files in `docs/memory-bank/` to restore project context
2. Pay special attention to `activeContext.md` for current priorities and `progress.md` for implementation state
3. Check `decisionLog.md` for undocumented behaviors that could affect your work

**After every meaningful project change:**

1. Update `activeContext.md` with the new focus or completed items
2. Update `progress.md` if implementation status changed
3. Update `decisionLog.md` if a new architectural decision was made or undocumented behavior was discovered
4. Update other files only when their specific scope is affected (e.g., `techContext.md` for dependency changes)

## Guidelines

- Keep entries **factual and traceable** — reference specific files, configs, or code locations
- Prefer **tables and bullet points** over prose for scannability
- Do not duplicate content across files — link to the appropriate file instead
- When in doubt about whether to update, update `activeContext.md` at minimum
- Add a dated changelog entry in files that have one (e.g., `decisionLog.md`)
