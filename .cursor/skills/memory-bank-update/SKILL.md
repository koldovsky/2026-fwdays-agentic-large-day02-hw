---
name: memory-bank-update
description: >-
  Updates the Memory Bank in docs/memory/ with recent changes, keeping
  technical details accurate and aligned with source. Use when the user asks to
  update the memory bank, sync documentation, or refresh project context.
---

# Memory Bank Update

## When to use

After significant code changes: new features, refactors, architecture changes, dependency updates, or completed milestones.

Triggered by phrases such as: "update memory bank", "sync docs", "refresh project docs".

## Inputs

- What changed (from `git diff`, conversation, or user description)

## Steps

1. Run `git diff --stat HEAD~5` to identify recent changes. If the history is shorter than five commits, use `git diff --stat` against the earliest reachable commit or the merge base as appropriate.
2. Read relevant Memory Bank files under `docs/memory/`.
3. For each changed area, update the matching file:
   - New feature → `progress.md` + `activeContext.md`
   - Architecture change → `systemPatterns.md` + `decisionLog.md`
   - Dependency change → `techContext.md`
   - Scope change → `projectbrief.md` + `productContext.md`
4. Verify updated content against actual source code (read files, grep for symbols).
5. Keep each Memory Bank file at or under **200 lines**; summarize if needed.

## Outputs

- List of updated Memory Bank files
- Summary of what changed and why

## Safety

- Do **not** remove manually curated content without asking the user.
- Do **not** add speculative information — only verified facts from code, config, or explicit user input.
- Do **not** exceed 200 lines per file — summarize if needed.
- Verify **all** technical claims against actual code (or authoritative config such as `package.json`).
