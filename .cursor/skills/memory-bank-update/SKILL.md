---
name: memory-bank-update
description: Updates the Memory Bank in docs/memory-bank/ with accurate, verified project context after substantive work. Use whenever the user asks to update the memory bank, sync documentation, refresh project docs, or align docs with recent changes — and after features, refactors, architecture or dependency changes when AGENTS.md expects the bank refreshed. Scope is this repository only; follow docs/memory-bank/README.md for file roles.
---

# Memory Bank update (this project)

## Purpose

Keep `docs/memory-bank/` aligned with reality so the next session or contributor sees correct goals, stack, decisions, and progress. Only record **verified** facts; do not invent or speculate.

## When to use

- User explicitly asks: “update memory bank”, “sync docs”, “refresh project context”, etc.
- After substantive code or tooling changes when [AGENTS.md](../../../AGENTS.md) calls for a bank refresh (features, fixes that change behavior, refactors, deps, milestones).

Skip for trivial-only edits (typos, formatting) unless they fix wrong facts in the bank.

## Inputs

- **What changed** — from `git diff`, `git log`, conversation, or the user’s description.
- **Optional scope** — which areas (UI, packages, app) if the user narrows it.

## Memory Bank layout (this repo)

All paths are under **`docs/memory-bank/`**. See [`docs/memory-bank/README.md`](../../../docs/memory-bank/README.md) for the canonical table.

| If you changed… | Update primarily |
|-----------------|------------------|
| Shipped work, milestones, what’s next, known issues | `progress.md`, `active-context.md` |
| ADR-style choices (architecture, APIs, tradeoffs) | `decisions.md` (newest first); touch `active-context.md` if it’s the current focus |
| Stack, commands, important paths, integrations | `tech-context.md` |
| Repo purpose, scope, non-goals | `project-brief.md` |

This project does **not** use separate `productContext.md` or `systemPatterns.md` files — use `project-brief.md` and `decisions.md` instead.

## Workflow

1. **Discover recent changes** (use what works in shallow or small repos):

   - Working tree: `git status`, `git diff --stat`, and optionally `git diff` for detail.
   - Recent commits: `git log -10 --oneline --decorate`.
   - Range stat: prefer `git diff --stat HEAD~1..HEAD` when `HEAD~1` exists; if `HEAD~N` is invalid (e.g. fewer than N commits), use `git diff --stat <oldest-commit>..HEAD` or stick to uncommitted diff + last few commits.

   Do not assume `HEAD~5` always exists.

2. **Read** the Memory Bank files that might be affected (`README.md` first if unsure, then the specific `.md` files).

3. **Edit** only what the changes justify. Preserve manually curated wording unless the user asks to replace it or facts are wrong — then fix facts, don’t silently delete nuance.

4. **Verify** every technical claim (commands, paths, package names, behavior) against the repo (e.g. `package.json`, source trees, configs). If uncertain, omit or say “verify” — do not guess.

5. **Length** — Keep each bank file **under ~200 lines**. If a file would grow past that, summarize, trim redundancy, and link to code paths instead of pasting large blocks.

## Outputs

Always give the user:

1. **List** of Memory Bank files touched (or explicitly “none”).
2. **Short summary** of what you updated and why (mapped to the actual changes).

## Safety

- Do **not** remove manually curated content without checking with the user (unless it is factually wrong and you are correcting it — say so in the summary).
- Do **not** add speculative or unverified details.
- Do **not** exceed ~200 lines per file without condensing.
- Do **not** duplicate all of `AGENTS.md` or upstream docs — summarize what matters for **this** fork/workstream and link where useful.

## Why this shape

Accurate, short bank files beat long stale essays. Shallow git histories are common; discovery steps must still work. File names and roles match this repo’s README so agents don’t write to non-existent paths.
