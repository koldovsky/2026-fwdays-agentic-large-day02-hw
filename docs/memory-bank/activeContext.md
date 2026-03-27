# Active Context

## Recently Done (2026-03-27)

- Created `.claude/rules/architecture.md` — architecture constraints
- Created `.claude/rules/conventions.md` — naming, formatting, import rules
- Created `.claude/rules/testing.md` — Vitest patterns, helpers, mocks
- Created `.claude/rules/do-not-touch.md` — protected files list
- Created `.claude/rules/i18n.mdc` — useI18n hook, t() keys, adding strings, Trans component, RTL
- Created `.claude/rules/elements.mdc` — factory functions, mutateElement, type guards, binding system
- Updated `AGENTS.md` — package table, all commands, `@` references to всіх 6 rules файлів
- Created `docs/memory-bank/` — memory bank (перенесено з кореня в docs/)
- Created `.claude/commands/new-action.md` — скаффолдить новий Excalidraw action
- Created `.claude/commands/memory-sync.md` — оновлює memory bank за підсумками сесії
- Created `.claude/skills/codebase-explore/SKILL.md` — скіл для дослідження кодобейсу
- Updated `codebase-explore` SKILL.md — розширено `description` для кращого тригерингу; додано `version: 1.0.0`

## Key Decisions

- Memory bank живе в `docs/memory-bank/`, не в корені
- Rules файли — `.mdc` з frontmatter (`description`, `globs`, `alwaysApply`)
- Project skills у `.claude/skills/` викликаються явно через `/skill-name` або авто-тригеряться за `description`
- `disable-model-invocation: true` — тільки явний виклик; `user-invocable: false` — тільки авто

## Open Questions / Next Steps

- Розібратись чому `/codebase-explore` все ще не знаходиться як skill (можливо потрібен інший формат або перезапуск)
