# Memory bank (`docs/memory/`)

Curated, source-verified notes for agents and humans working in this repo. These files are **not** a substitute for code or `docs/technical/`; they hold a compact snapshot of product scope, architecture, toolchain, and notable decisions.

## When to update

Refresh after **material** changes: behavior in editor or app shell, public API or exports, collaboration or persistence, build/CI/toolchain, or goals that shift product scope. Skip churn for typos-only or purely cosmetic edits unless they affect how the repo is run or understood.

For a step-by-step workflow and path triggers, use the Cursor skill `memory-bank-update` (`.cursor/skills/memory-bank-update/SKILL.md`).

## Files

| File | Role |
|------|------|
| `activeContext.md` | Short operational snapshot; sync after notable behavior changes. |
| `progress.md` | Rolling log of memory-doc work and follow-ups. |
| `decisionLog.md` | High-impact behaviors and constraints that are easy to miss; keep aligned with code and `docs/technical/code-notes.md` where relevant. |
| `projectbrief.md` | Repo purpose, layout, and verified entrypoints (packages, app, public API). |
| `productContext.md` | User-facing intent and UX scenarios. |
| `systemPatterns.md` | Architecture and state/render boundaries (monorepo, actions, canvas). |
| `techContext.md` | Dependencies, build, TypeScript/Vite/tooling context. |

## Rules

- State only what you can verify in source, configs, or official project docs; no speculation.
- Prefer short bullets; keep each file **under about 200 lines** (summarize or link out).
- Do not delete substantive curated content without an explicit decision; extend or correct instead.
- After edits, spot-check claims against the paths cited in each file’s checkpoints or related docs.

## Related

- Repository overview and commands: `AGENTS.md`
- Local setup: `docs/technical/dev-setup.md` when present
- Deeper technical notes: `docs/technical/`
