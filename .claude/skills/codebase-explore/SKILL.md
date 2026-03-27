---
name: codebase-explore
description: Use this skill when the user asks to "explore", "investigate", "understand", or "map" a part of the codebase, asks "how does X work?", "where is X implemented?", "what does X do?", wants to trace data flow, understand module responsibilities, find dependencies, or get an overview of an unfamiliar area. Trigger this skill proactively whenever the user is trying to orient themselves in the code before making changes.
version: 1.0.0
---

# Skill: Codebase Explorer

Helps understand an unfamiliar area of the codebase before making changes.

## Steps

1. Identify relevant directories and files using Glob and Grep
2. Read top-level comments, README, or index files in the area
3. Map the key files and their responsibilities
4. Trace data flow: entry point → processing → output
5. Identify dependencies (imports from other packages)
6. Present a concise summary

## Output Format

- **Purpose**: what this area does
- **Key files**: path + one-line responsibility each
- **Data flow**: entry → steps → output
- **Dependencies**: which other packages/modules are involved
- **Related files**: where to look next for deeper investigation

## Safety

READ-ONLY — do not modify any files during exploration.
Verify findings against actual code, not assumptions.
