---
name: agent-review
description: >-
  Structured code review for this monorepo: security, protected layers, package boundaries,
  TypeScript/React conventions, and tests. Use when the user runs the code-review command,
  asks for a PR review, pre-commit review, or audit of current changes.
---

# Agent Review (code review)

## Purpose

Perform a **focused, actionable code review** of the requested scope (diff, files, or whole PR), aligned with this repository’s rules and architecture.

## When to use

- Invoked via the project **code-review** Cursor command (`/code-review`).
- User asks explicitly for code review, PR feedback, or a security pass.

## Inputs

- **Scope** — default to `git diff` / changed files in the conversation; use paths the user names if given.
- **Rules** — apply `.cursor/rules/security.mdc`, `.cursor/rules/do-not-touch.mdc`, `.cursor/rules/conventions.mdc`, `.cursor/rules/excalidraw-architecture.mdc`, `.cursor/rules/element-package.mdc`, `.cursor/rules/math-module.mdc` when relevant.

## Workflow

1. **Establish scope**  
   Identify which files/commits to review. If unclear, use unstaged + staged changes or the last commit touching the feature.

2. **Protected layers**  
   Flag any edits to `packages/excalidraw/scene/Renderer.ts`, `packages/excalidraw/data/restore.ts`, `packages/excalidraw/actions/manager.tsx`, `packages/excalidraw/types.ts` — these require explicit process; call that out if present.

3. **Security (client / monorepo)**  
   - No secrets in `VITE_*` or client bundles; no hardcoded credentials.  
   - XSS sinks: `dangerouslySetInnerHTML`, `innerHTML`, `eval` on untrusted strings.  
   - `target="_blank"` → `rel="noopener noreferrer"` for external links.  
   - Imports / pasted scene data treated as untrusted where applicable.

4. **Architecture & boundaries**  
   - `@excalidraw/element`: no React, no `packages/excalidraw` imports; reuse existing exports from `packages/element/src` and `index.ts`.  
   - Geometry-only logic → `@excalidraw/math` per rules.  
   - Match import patterns (`import type`, path aliases) used nearby.

5. **Conventions**  
   - React: functional components, `{Name}Props`, named exports, colocated tests where the codebase does.  
   - TS: strict — avoid `any` and `@ts-ignore` unless justified.  
   - File naming: kebab-case for non-component TS; PascalCase for React components.

6. **Quality**  
   - Correctness and edge cases for the change.  
   - Tests: new behavior should have or update tests where the package already tests similar code.  
   - Performance: obvious hot-path regressions (e.g. per-frame allocations) if visible.

## Output format

Respond in this structure (use Ukrainian or English to match the user’s language):

1. **Summary** — 2–4 sentences: what changed and overall risk.  
2. **Findings** — bullet list grouped by **severity** (`blocking` / `major` / `minor` / `nit`). Each item: file (or area), issue, **why it matters**, **concrete fix** (or question if ambiguous).  
3. **What looks good** — short list if applicable.  
4. **Suggested follow-ups** — optional tests, docs, or refactors (non-blocking).

Be direct; do not restate large diffs. Prefer specific line-level references when using tools that support them.
