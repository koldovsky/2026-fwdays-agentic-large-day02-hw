---
name: git-commit-push
description: Generates a conventional commit line from staged changes, runs git commit and git push to origin for the current branch. Use when the user asks to commit, push, commit and push, or wants a conventional message plus those actions. If they only want suggested wording without committing, follow the dry-run output section.
---

# Git commit message and push

## When to use

- User wants to **commit staged changes** and **push** to `origin`
- User wants a commit message based on **staged** changes plus the matching push
- User only wants the **text** of a message and push command (dry run) — see [Dry run only](#dry-run-only)

## Rules

1. **Context**: Use **only** `git diff --staged` (cached) — file list and hunks. Ignore unstaged and untracked unless the user says otherwise.
2. **Length**: Entire first line must be **under 200 characters**.
3. **Format** (single line, no trailing period on description):

   ```text
   <type>(<scope>): <description> (#<current-branch-name>)
   ```

4. **Type** from branch name prefix (first path segment before `/`):

   | Branch prefix | `type` |
   |---------------|--------|
   | `fix/`        | `fix`  |
   | `feature/`    | `feat` |
   | `tests/`      | `test` |

   If the branch does not start with one of these prefixes, use `chore` as `type` unless the user specifies another type.

5. **Scope**: Infer from staged paths — short **kebab-case** token (e.g. `excalidraw-stats`, `element-properties-panel`). Prefer the smallest meaningful module or area shared by most changes.

6. **Description**: Imperative mood, concise, **no** ending period (e.g. `add stats rows component`, `wire element properties panel`).

7. **Suffix**: Append a space and `(#` + full current branch name + `)` exactly as returned by `git branch --show-current`.

## Steps (agent) — default: commit and push

Run from the **repository root** (workspace root unless the user’s git repo is elsewhere).

1. `git branch --show-current` → branch name (if empty, stop: not in a git repo or detached state without a clear branch — report briefly).
2. Map branch prefix → `type` (or `chore`).
3. `git diff --staged --name-only` — if **no output**, stop: say nothing is staged; do **not** run `git commit` or `git push`.
4. `git diff --staged` (as needed) → infer `scope` and `description`.
5. Assemble the full first line; if over 200 chars, shorten `description` (keep type, scope, and branch suffix).
6. **Commit** the exact one-line message:
   - Prefer a method that avoids shell-breaking characters: write the line to a temp file and run `git commit -F <path>`, then delete the temp file; or use your environment’s equivalent safe single-argument commit API.
   - Do **not** use `git commit` without `-m` or `-F` if it would open an interactive editor (non-interactive agents must pass the message explicitly).
7. If `git commit` fails (hooks, empty commit, etc.), print the command output and **do not** push.
8. **Push**: `git push origin <same-branch-name>`. If push fails, print the error (e.g. need to pull, auth); do not force-push unless the user explicitly requests it and names the scope.

After success, briefly confirm: committed with that subject line and pushed to `origin/<branch>`.

## Dry run only

Use when the user **explicitly** asks only for a commit message, suggested wording, or the push command **without** running git (e.g. “suggest a commit message”, “what would the commit line be”).

Then:

1. Follow context and format rules above.
2. Return **only** these two lines, no preamble or markdown fences:

   ```text
   <type>(<scope>): <description> (#<branch>)
   git push origin <branch>
   ```

3. Do **not** run `git commit` or `git push`.

### Example (dry run)

Branch: `feature/APP-12345`

```text
feat(main-component): add lazy loading to components (#feature/APP-12345)
git push origin feature/APP-12345
```

## Notes

- Do **not** `git add` or stage files unless the user explicitly asks to stage specific paths; this skill assumes changes are **already staged**.
- If the user asks to both stage and commit, stage only what they specify, then follow the default steps.
- Never `git push --force` or rewrite remote history unless the user gives explicit, scoped approval.
