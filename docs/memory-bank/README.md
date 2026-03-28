# Memory bank

The memory bank is a **small set of markdown files** in this folder that hold durable project context: goals, current focus, technical choices, and progress. It is the single source of truth for “where we are and why” between sessions and between contributors.

## Why use it

- Agents and humans have limited context windows; these files survive across chats and checkouts.
- Decisions and constraints are written down instead of living only in chat history or implicit knowledge.

## When to update (required)

**After each substantive project change**, refresh the relevant file(s) before considering the work done. Substantive means any of:

- New or changed behavior (features, bug fixes, refactors that affect how the app works).
- New or removed dependencies, build steps, or tooling.
- Architectural or API decisions worth remembering.
- Completed milestones or shifted priorities.

**Trivial edits** (typos, formatting-only, one-line comments with no behavior change) do not require an update unless they correct factual context in the bank.

If nothing applies to a given file, leave it unchanged or add a one-line “no change” note in `active-context.md` dated for that session—only when you touched the repo but had no bank-relevant updates.

## Files and responsibilities

| File | Purpose |
|------|--------|
| [`project-brief.md`](project-brief.md) | What this repo is for, scope, non-goals, stakeholders if relevant. |
| [`active-context.md`](active-context.md) | Current sprint or task focus, open questions, very recent decisions (last session or two). |
| [`tech-context.md`](tech-context.md) | Stack, how to run/build/test, important paths, integration points. |
| [`decisions.md`](decisions.md) | Short ADR-style entries: decision, context, consequences (newest first). |
| [`progress.md`](progress.md) | What shipped, what is next, known issues or tech debt worth tracking. |

Keep each file **short and scannable** (prefer bullets; avoid pasting large code blocks—link to paths in the repo instead).

## How agents should use this folder

1. **Start** a substantial task by skimming `active-context.md` and `progress.md`, then `tech-context.md` if touching build or architecture.
2. **End** the task by updating every file that new information affects (see table above).
3. **Do not** duplicate `AGENTS.md` or official upstream docs; summarize only what matters for *this* fork or workstream, and link to other docs when possible.

## Maintenance

If the structure of the project changes (e.g. new top-level package), update `tech-context.md` and, if needed, `project-brief.md` in the same change set.
