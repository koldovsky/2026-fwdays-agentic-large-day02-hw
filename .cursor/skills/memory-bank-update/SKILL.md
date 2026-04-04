---
name: memory-bank-update
description: Updates the Memory Bank with recent changes, ensuring technical details match the repo. Use when the user asks to update the memory bank, sync documentation, or refresh project context.
---

# Memory Bank Update

## When to use

After **significant** code or project changes: new features, refactors, architecture shifts, dependency or tooling updates, or completed milestones.

**Triggers:** “update memory bank”, “sync docs”, “refresh project docs”, “sync memory bank”.

## Inputs

- **What changed** — from `git diff` / `git log`, the conversation, or an explicit user summary.

## Steps

1. **Recent delta** — Run `git diff --stat HEAD~5` (or `git diff --stat` / `git log -5 --oneline` if history is shallow or `HEAD~5` is unavailable).
2. **Read context** — Open [docs/memory-bank/README.md](../../../docs/memory-bank/README.md) and the Memory Bank files under `docs/memory-bank/` that correspond to the change.
3. **Map updates** — For each affected area, edit the matching file(s):
   - **New feature / milestone** → `progress.md`, `activeContext.md`
   - **Architecture / patterns** → `systemPatterns.md`, `decisionLog.md` (if a decision or hack was introduced)
   - **Dependencies, scripts, CI, infra** → `techContext.md`
   - **Repo structure, stack, scope** → `projectbrief.md`; **product/UX** → `productContext.md`
4. **Verify** — Cross-check every technical claim (paths, commands, behavior) against source, configs, or `AGENTS.md`.
5. **Length** — Keep each Memory Bank file **under 200 lines**; trim, table-ify, or move detail to `decisionLog.md` / file references rather than bloating one file.

## Outputs

- **List** of Memory Bank files touched.
- **Short summary** of what was updated and why (factual, tied to the change).

## Safety

- **Do not** delete or rewrite manually curated sections without explicit user approval — merge and extend instead.
- **Do not** add guesses, roadmaps, or “probably” — only verified or user-stated facts.
- **Do not** exceed **200 lines per file** in `docs/memory-bank/`; summarize and link.
- **Protected areas** — If the change touched files under [do-not-touch rules](../../../.cursor/rules/do-not-touch.mdc), note that in `decisionLog.md` or `activeContext.md` only if relevant; do not misrepresent scope.

## Reference

File purposes and “update when” matrix: [docs/memory-bank/README.md](../../../docs/memory-bank/README.md).
