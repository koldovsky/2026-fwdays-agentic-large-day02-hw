# Memory Bank

The Memory Bank is a **small set of markdown files** in `docs/memory/` that hold durable project context: what the product is, how the code is organized, what changed recently, and which decisions matter for future work. It is meant for **humans and coding agents** so new sessions do not have to rediscover the repo from scratch.

## When to read it

- **Starting substantive work** in this repository: skim `activeContext.md` first, then open deeper files as needed.
- **Onboarding** or **handoff**: read `projectbrief.md`, `systemPatterns.md`, and `techContext.md` in that order.

## When to update it (required after project changes)

After **any meaningful change to the codebase or product**—features, refactors, dependency shifts, new constraints, fixed bugs that alter behavior, or documentation that changes how the system works—**update the Memory Bank in the same change set** (same PR or commit series) whenever applicable.

You do **not** need to touch every file for every typo. Do update the files whose scope matches what changed.

| If you changed… | Update these (at minimum) |
|----------------|-----------------------------|
| Product goals, users, flows, UX | `productContext.md` |
| Stack, tooling, env vars, build/test commands | `techContext.md` |
| Architecture, patterns, boundaries between packages/app | `systemPatterns.md` |
| Scope, milestones, what is done vs not done | `progress.md` |
| New/changed architectural or product **decisions** | `decisionLog.md` (and consider `docs/technical/decisionlog.md` if that doc is your canonical ADR trail) |
| Where work is focused, hotspots, TODOs, risks, “what we touched last” | `activeContext.md` |
| High-level repo purpose and structure | `projectbrief.md` (only when those fundamentals change) |

### Checklist after a change

1. Identify which rows in the table apply.
2. Edit those files: keep bullets **factual**, **path-oriented** (cite real files when useful), and **current**—remove or rewrite stale bullets instead of piling contradictions.
3. In `activeContext.md`, refresh **recently changed areas** and any **TODO/FIXME** or **risk** sections if your work affected them.
4. If you added a decision worth remembering, append a short entry to `decisionLog.md` (Decision / Context / Alternatives / Why / Trade-offs).

## File reference

| File | Role |
|------|------|
| `projectbrief.md` | Stable overview: what this repo is, who it is for, main use cases, entry points. |
| `productContext.md` | Product language: goals, personas, flows, UX patterns. |
| `techContext.md` | Versions, frameworks, infra, tooling, key dependencies. |
| `systemPatterns.md` | How code is structured: packages, state, data flow, conventions. |
| `progress.md` | What exists, what is partial, gaps, test/coverage notes. |
| `decisionLog.md` | Reversible or notable decisions in Memory Bank form. |
| `activeContext.md` | Short-lived “now”: active modules, recent edits, open problems, complexity hotspots. |

## Relationship to other docs

- **`docs/product/`** and **`docs/technical/`** hold longer-form PRDs, architecture, and setup guides. The Memory Bank should **summarize and point to** them (see the “Documentation references” sections already present in several memory files), not duplicate entire documents.
- Prefer **one source of truth**: if a detail lives only in `docs/technical/architecture.md`, the Memory Bank should link or cite it rather than copying long passages that will drift.

## Conventions

- Use **present tense** for current state; mark uncertainty explicitly (“not verified”, “needs follow-up”).
- Prefer **file paths** over vague references (`excalidraw-app/App.tsx`, not “the main app file”).
- Keep entries **scannable**: short bullets, clear headings, no essay-length blocks unless necessary.

Maintaining this folder after each real change keeps agent and human context aligned with the repo.
