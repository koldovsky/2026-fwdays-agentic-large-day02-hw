# Code review (Agent Review)

1. Read and follow the project **Agent Review** skill: `.cursor/skills/agent-review/SKILL.md` (instructions, output format, package boundaries, and security).

2. Define review scope:
   - if the user did not specify files — use current changes (`git diff`, `git status`) or chat context (open / recently viewed files);
   - if paths, a branch, or a PR are given — limit the review to those.

3. Run the review using the checklist in the skill (protected files, security, architecture, conventions, tests).

4. Format the response **strictly** per the “Output format” section in `.cursor/skills/agent-review/SKILL.md` (match the user’s language when they write in a non-English locale).
