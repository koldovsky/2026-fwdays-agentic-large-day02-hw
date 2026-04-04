---
name: memory-bank-update
description: Updates the Memory Bank in docs/memory with accurate technical details from recent work. Use when the user asks to update the memory bank, sync documentation, refresh project context, or after substantive code changes (features, refactors, architecture, dependencies, milestones).
---

# Skill: Memory Bank Update

## When to use

After significant code changes: new features, refactors, architecture changes, dependency updates, or completed milestones.

Triggered by: "update memory bank", "sync docs", "refresh project docs", "refresh project context".

## Inputs

- What changed (from `git diff`, conversation, or user description)

## Steps

1. **Scope recent changes**
   - Run `git diff --stat HEAD~5` (or `git diff --stat` / `git log -5 --oneline` if history is short or shallow).
   - Use conversation or explicit user notes when git alone is insufficient.

2. **Read current Memory Bank** in `docs/memory/`:
   - `projectbrief.md`, `productContext.md`, `activeContext.md`, `progress.md`
   - `systemPatterns.md`, `decisionLog.md`, `techContext.md`

3. **Map updates to files**
   - New feature / milestone → `progress.md` + `activeContext.md`
   - Architecture / patterns → `systemPatterns.md` + `decisionLog.md` (when a decision is recorded)
   - Tooling, stack, versions → `techContext.md`
   - Scope / product goals → `projectbrief.md` + `productContext.md`

4. **Verify against source**
   - Confirm filenames, paths, commands, and behavior by reading or searching the codebase — not from memory alone.

5. **Length**
   - Keep each Memory Bank file **under 200 lines**; compress or split topics if needed.

## Outputs

- List of updated Memory Bank files (paths under `docs/memory/`).
- Short summary: what changed in the repo/docs and why each file was touched.

## Safety

- Do **not** remove manually curated content without asking the user.
- Do **not** add speculative or unverified claims.
- Do **not** exceed **200 lines per file** — summarize instead of dumping.
- Verify **all** technical claims against the actual repository.
