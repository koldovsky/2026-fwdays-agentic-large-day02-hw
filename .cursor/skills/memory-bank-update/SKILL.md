---
name: memory-bank-update
description: Updates the Memory Bank with recent changes, ensuring all technical details are accurate and up to date. Use when the user asks to update the memory bank, sync documentation, or refresh project context.
---

# Skill: Memory Bank Update

## When to use

After significant code changes: new features, refactors,
architecture changes, dependency updates, or completed milestones.
Triggered by: "update memory bank", "sync docs",
"refresh project docs".

## Inputs

- What changed (from git diff, conversation, or user description)

## Steps

1. **List changed paths** using a base that matches your workflow (do not assume `HEAD~5`):
   - On a feature branch: `git merge-base main HEAD` (or `origin/main`, etc.) then `git diff --name-only $(git merge-base main HEAD)...HEAD`
   - For WIP edits: `git status` then `git diff --name-only` and `git diff --cached --name-only` for staged files
   - Optional: `git diff --stat <base>...HEAD` once `<base>` is chosen
2. Read the Memory Bank files in `docs/memory/` that correspond to those paths and topics (`activeContext.md` first).
3. For each changed area, update the matching file:
   - New feature → `progress.md` + `activeContext.md`
   - Architecture change → `systemPatterns.md` + `decisionLog.md`
   - Dependency change → `techContext.md`
   - Scope change → `projectbrief.md` + `productContext.md`
4. Verify updated content against actual source code
5. Ensure each file stays under 200 lines

## Outputs

- List of updated Memory Bank files
- Summary of what changed and why

## Safety

- Do NOT remove manually curated content without asking
- Do NOT add speculative information — only verified facts
- Do NOT exceed 200 lines per file — summarize if needed
- Verify ALL technical claims against actual code
