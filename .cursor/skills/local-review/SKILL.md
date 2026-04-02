---
name: local-review
description: Reviews only current local git changes in the repository, writes a structured markdown report with severity, short issues, and proposed fixes to reviews/code-review-YYYY-MM-DD-<branch>.md, and prints the same report in chat. Use when the user asks for a local code review, pre-merge review of working-tree or branch diffs, or invokes local-review.
---

# Local code review

## When to use

- User asks to review local changes, uncommitted work, or current branch vs base
- Pre-merge / sanity check before commit or PR

## Scope and rules

- Review **only** current local changes (`git diff`, `git diff --cached`, and/or diff vs merge base as appropriate for “what changed locally”).
- Focus on changed files and code they directly impact.
- **Do not modify code** unless the user explicitly asks.
- **Do not invent issues** — every finding must map to observable code or diff behavior.
- Findings must be **concrete and file-specific**.

## Review priorities (in order)

1. Correctness  
2. Regressions  
3. Security  
4. Performance  
5. Maintainability  
6. Readability  
7. Test coverage  

## Severity labels (use exactly these)

| Label | Meaning |
|-------|---------|
| **Blocker** | Must fix before merge: breaks core behavior, security, build, or data integrity |
| **Major** | High impact: likely bug, regression, or unsafe pattern |
| **Minor** | Lower risk: maintainability, edge case, or clarity |
| **Nit** | Optional: style or small cleanup |

## Output file path

1. Save the full report under:

   `reviews/code-review-YYYY-MM-DD-<branch>.md`

2. Resolve placeholders:
   - **YYYY-MM-DD** — current local calendar date when the review runs (use the authoritative “today” from the session if provided).
   - **branch-name** — current git branch name, **sanitized to kebab-case** (lowercase, replace `/`, spaces, and other unsafe filename characters with `-`, collapse repeated `-`, trim leading/trailing `-`).

3. Create the `reviews/` directory at the repo root if it does not exist.

4. **Also print the identical report** in the chat response.

## Report template

Use this structure (fill counts and table rows from the actual review):

```markdown
# Local Code Review

**Date:** YYYY-MM-DD  
**Branch:** branch-name

## Summary
- Files reviewed: <number>
- Findings: <number>
- Blockers: <number>
- Majors: <number>
- Minors: <number>
- Nits: <number>

## Findings

| Severity | File | Short issue | Why it matters | Proposed fix |
|---|---|---|---|---|
| Blocker/Major/Minor/Nit | path/to/file.ts | short description | One sentence. | Actionable fix. |

## Missing coverage
[List important scenarios or tests missing because of these changes, or state none identified.]

## Merge decision
[One line: Approved | Approved with minor fixes | Changes required]
```

## Findings table rules

- One issue per row.
- **Short issue** — very short phrase.
- **Why it matters** — **one sentence** only.
- **Proposed fix** — concrete and actionable; include file path in the row.
- **Severity** — exactly: `Blocker`, `Major`, `Minor`, or `Nit`.
- No duplicate rows for the same underlying issue.
- If there are no issues: empty table body (headers only), counts all zero, **Merge decision: Approved**.

## Merge decision criteria

- Any **Blocker** → **Changes required**
- Any **Major** → **Changes required**
- Only **Minor** / **Nit** → **Approved with minor fixes**
- No findings → **Approved**

## Quality bar

- Prefer **factual** findings tied to the diff or file content.
- No generic advice unrelated to these changes.
- Do not pad with hypothetical problems.

## Suggested prep (agent)

- Inspect scope with `git status`, `git diff`, and `git diff --cached` as needed.
- Count **files reviewed** as distinct paths touched in the reviewed change set.
