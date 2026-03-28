# Code review (Agent Review)

1. Read and follow the project **Agent Review** skill: `.cursor/skills/agent-review/SKILL.md` (instructions, output format, package boundaries, and security).

2. Define review scope:
   - if the user did not specify files — use current changes (`git diff`, `git status`) or chat context (open / recently viewed files);
   - if paths, a branch, or a PR are given — limit the review to those.

3. Run the review using the checklist in the skill (protected files, security, architecture, conventions, tests).

4. Format the response **strictly** per the “Output format” section in `.cursor/skills/agent-review/SKILL.md` (match the user’s language when they write in a non-English locale).

## Example

**Вхід (input):** користувач викликає `/code-review` без аргументів (огляд поточних змін у `git`) **або** пише, наприклад: «Зроби review для `packages/math/src/point.ts`» / «PR review: гілка `feature/foo`».

**Очікуваний вихід (output format):** відповідь у чотирьох блоках, як у skill — без копіювання всього diff:

1. **Summary** — 2–4 речення: що змінилося, загальний ризик.
2. **Findings** — маркований список за **severity**: `blocking` / `major` / `minor` / `nit`; кожен пункт: файл (або зона), проблема, чому це важливо, конкретна правка або питання.
3. **What looks good** — коротко, якщо є що відзначити.
4. **Suggested follow-ups** — опційно: тести, доки, рефакторинг (не блокери).

Якщо користувач писав українською — ті самі розділи українською; якщо англійською — англійською.
