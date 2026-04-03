# Agent skills catalog

Skills are procedural playbooks under `.cursor/skills/<skill-name>/SKILL.md`. Read the matching skill when the user request matches **When to use** or **Trigger** hints below.

## Available skills

### build-verify

- **Path:** `.cursor/skills/build-verify/SKILL.md`
- **When:** After code edits that might break compilation or bundling.
- **Triggers:** build, compile, verify build, green build.

### codebase-explore

- **Path:** `.cursor/skills/codebase-explore/SKILL.md`
- **When:** Mapping an unfamiliar folder, tracing a feature, or answering “how does X work?”.
- **Triggers:** explore, investigate, trace, map module.

### memory-bank-update

- **Path:** `.cursor/skills/memory-bank-update/SKILL.md`
- **When:** After substantive edits; keep `docs/memory/*.md` factual and bump **Last synced** in `docs/memory/README.md`.
- **Triggers:** update memory bank, sync docs, refresh project context.

### excalidraw-ref (generated)

- **Path:** `.cursor/skills/excalidraw-ref/SKILL.md` (after `npx repomix --skill-generate --skill-output .cursor/skills/excalidraw-ref --force`)
- **When:** Need fast structural reference for this repo (stack, tree, file inventory from generated references).

## Project rules

Persistent constraints live in `.cursor/rules/*.mdc`. Prefer **scoped** rules (globs) over large always-on rules unless necessary.

## Commands (slash)

Repeatable chat templates live in `.cursor/commands/*.md` (e.g. `/review-code`, `/create-component`).
