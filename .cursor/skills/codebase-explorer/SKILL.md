---
name: codebase-explorer
description: Maps an unfamiliar area of a codebase read-only—entry points, key files, data flow, and cross-package dependencies—with a structured summary. Use when the user asks to explore, investigate, or understand how something works, or when onboarding to a module, feature, or file pattern.
---

# Codebase Explorer

## When to use

- Unfamiliar module, feature, or directory.
- Triggers: "explore", "investigate", "how does X work?", "where is Y handled?"

## Inputs

- **Area of interest**: module path, feature name, glob/file pattern, or symbol the user cares about.
- Optional: user-attached **@folder** or **@codebase** (or equivalent) to narrow scope.

## Steps

1. **Locate scope** — Use search (`grep`/semantic search), globs, and any **@folder** / **@codebase** context to list candidate files; prefer the smallest set that still answers the question.
2. **Read orientation** — Open README, `AGENTS.md`, package docs, or top-of-file comments in that area when present.
3. **Map responsibilities** — For each important file: one line on its role (not a full recap of every export).
4. **Trace data flow** — Follow the path: entry (route, CLI, public API, action) → processing → output (UI, file, network, state). Cite real symbols and files when stating flow.
5. **Dependencies** — Note imports that cross package boundaries (e.g. workspace packages, `node_modules` boundaries) and tight coupling.
6. **Verify** — Every claim about behavior should be backed by something read in the repo; flag uncertainty explicitly.

## Outputs

Deliver in this order:

1. **Summary**
   - **Purpose** — What this area does for the product or library.
   - **Key files** — Table or short list: path → responsibility.
   - **Data flow** — Bullet path: entry → … → output (with file/symbol pointers).
   - **Dependencies** — Internal packages/modules and notable external libs.
2. **Deeper dive** — Ordered list of files worth opening next (with one-line why).

## Safety

- **Read-only** — Do not create, edit, delete, or format files during exploration. No drive-by fixes or refactors.
- **Evidence-based** — Prefer citations to actual code over assumptions; if something is inferred, label it as inference.

## If scope is huge

Narrow to a vertical slice (one user flow or one public API), summarize that slice first, then offer to expand.
