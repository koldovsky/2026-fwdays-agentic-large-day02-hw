---
name: memory-bank-update
description: Updates the Memory Bank in docs/memory/ with recent, verified changes so project context stays accurate. Use when the user asks to update the memory bank, sync documentation, refresh project context, or align docs/memory after meaningful code or product changes.
---

# Memory Bank Update

## When to use

After **meaningful** codebase or product changes: new features, refactors, architecture shifts, dependency or tooling updates, behavior-changing fixes, or completed milestones.

**Triggers:** "update memory bank", "sync docs", "refresh project docs", "align memory bank", same intent after a PR or large edit.

## Inputs

- **What changed** — From `git diff`, conversation summary, or explicit user description.
- Optional: user points to specific files or areas to reflect.

## Steps

1. **Recent delta** — Run `git diff --stat HEAD~5` (or `HEAD~1` / `git diff --stat` if history is shallow or range fails) to see touched areas.
2. **Read** [`docs/memory/README.md`](../../../docs/memory/README.md) for file roles and the **“If you changed…”** table; open the Memory Bank files that apply.
3. **Map changes to files** — Use the README table as source of truth; examples:
   - Product goals, users, flows, UX → `productContext.md` (and `projectbrief.md` if fundamentals shifted)
   - Stack, tooling, env, build/test commands → `techContext.md`
   - Architecture, package boundaries, patterns → `systemPatterns.md`
   - Scope, milestones, done vs not done → `progress.md`
   - Notable or reversible decisions → `decisionLog.md` (and `docs/technical/decisionlog.md` if that is the canonical ADR trail)
   - Current focus, hotspots, risks, last-touch summary → `activeContext.md`
   - Repo purpose and high-level structure → `projectbrief.md` (only when those change)
4. **Verify** — Every technical claim against **actual** source (read files, configs, package.json). Mark uncertainty explicitly if something cannot be verified.
5. **Length** — Keep each `docs/memory/*.md` file **under 200 lines**; trim, merge bullets, or summarize stale sections instead of stacking contradictions.

## Outputs

1. **List** of updated Memory Bank files (paths).
2. **Summary** — What was wrong or missing before, what you changed, and why (short bullets).

## Safety

- Do **not** remove manually curated content without asking the user.
- Do **not** add speculative or inferred facts — only verified statements; label gaps (“not verified”, “needs follow-up”) when needed.
- Do **not** exceed **200 lines per** `docs/memory/*.md` file.
- Prefer **present tense**, **path-oriented** bullets; link to longer docs under `docs/product/` and `docs/technical/` instead of duplicating them.

## If nothing material changed

Say so briefly; avoid churn in `activeContext.md` or other files for typo-only or trivial edits unless the user asked to refresh anyway.
