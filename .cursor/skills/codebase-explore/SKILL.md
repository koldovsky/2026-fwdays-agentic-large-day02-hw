---
name: codebase-explore
description: >-
  Systematically map an unfamiliar area of the Excalidraw monorepo using broad-to-deep
  navigation (folder brief, key files, data flow), then summarize findings with paths.
---

# Skill: Codebase Explore

## When to use

- Unfamiliar module, feature, or bug area.
- User asks: explore, investigate, how does X work, where is Y implemented.

## Inputs

- Area: package/path/feature name (e.g. `packages/excalidraw/data`, export pipeline, frames).

## Steps

1. Start broad: list directory and read nearby `README.md` if present.
2. Identify entry points (public exports, main components, `index.ts`).
3. Narrow: open 2–5 highest-signal files; trace imports/exports.
4. Map data flow: input event or API → state mutation → render or persistence.
5. Note cross-package dependencies (`@excalidraw/*`).
6. Summarize: bullet findings with **file paths**; separate **verified facts** vs **hypotheses**.

## Outputs

- Concise structured summary with citations (`path/to/file.ts`).

## Safety

- Do not claim files exist without checking; if search returns nothing, say so.
- Prefer `@folder` / `@file` style scoping over loading the whole repo into context.
