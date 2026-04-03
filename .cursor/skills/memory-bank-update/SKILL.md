---
name: memory-bank-update
description: >-
  Sync the Memory Bank (docs/memory) after meaningful project changes so future
  agent sessions start with accurate facts. Update README Last synced when done.
---

# Skill: Memory Bank Update

## When to use

- After features, refactors, dependency upgrades, architecture shifts, new or changed `docs/`, or updates to `.cursor/rules` / skills.
- User says: update memory bank, sync project docs, refresh onboarding facts.

## Inputs

- What changed (from `git diff`, PR description, or chat summary).

## Steps

1. Open `docs/memory/README.md` and confirm which subfiles match the change areas.
2. For each impacted file under `docs/memory/` (see table in `AGENTS.md`):
   - Edit only **verifiable** facts; confirm paths and `package.json` scripts against the repo.
   - Update cross-links if new docs were added under `docs/`.
3. If `AGENTS.md` or `.cursor/` layout changed, update `docs/memory/activeContext.md` or `docs/memory/progress.md` so the next session knows where to look.
4. When the maintenance pass is complete for this change-set, set **Last synced** in `docs/memory/README.md` to today’s date (ISO `YYYY-MM-DD`) and one short note (optional) in parentheses.

## Outputs

- Updated markdown under `docs/memory/` and a refreshed **Last synced** line in `docs/memory/README.md`.

## Safety

- Never invent version numbers, commands, or paths — verify against `package.json` and source.
- Keep each Memory Bank file concise; prefer links to code or AGENTS over pasting large blocks.
