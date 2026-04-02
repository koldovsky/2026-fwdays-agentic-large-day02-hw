---
name: codebase-explorer
description: Explores unfamiliar areas of the codebase by mapping key files, responsibilities, data flow, and dependencies. Use when the user asks to explore or investigate code, or asks how a feature/module works.
---

# Codebase Explorer

## When to use

Use this skill when you need to understand an unfamiliar area of the codebase.

Trigger examples:
- "explore"
- "investigate"
- "how does X work?"

## Inputs

- Area of interest (module, feature, or file pattern)

## Workflow

1. Identify relevant directories and files using references like `@folder` or `@codebase`.
2. Read local README files or top-level comments in the target area.
3. Map key files and briefly state each file's responsibility.
4. Trace data flow from entry point to processing to output.
5. Identify dependencies, including imports from other packages.
6. Document findings in a concise summary.

## Outputs

- Summary including:
  - purpose
  - key files
  - data flow
  - dependencies
- List of related files for deeper investigation

## Safety

- READ-ONLY: do not modify files during exploration.
- Verify findings against actual code, not assumptions.
