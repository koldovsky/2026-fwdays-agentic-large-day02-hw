---
name: codebase-explore
description: Explores an unfamiliar area of the codebase to build understanding quickly by locating relevant entry points, mapping key files/modules, and summarizing how the flow works. Use when the user asks to explore, investigate, or understand a part of the code.
---

# Skill: Codebase Explore

## When to use
When you need to understand an unfamiliar code area.

## Inputs
- A question or goal (what to understand)
- Optional: suspected directory/file, feature name, error message, or symbols

## Steps
1. Identify the likely entry points (routes, commands, main modules, or feature folders)
2. Locate the key files and “source of truth” for the behavior
3. Trace the execution/data flow end-to-end (call chain, events, state, IO)
4. Summarize the findings as:
   - Key files
   - Main flow (happy path)
   - Important edge cases / invariants
   - Where to change code safely
5. If multiple candidate areas exist, narrow down with quick targeted searches and re-trace

## Outputs
- A concise map of relevant files and responsibilities
- A short narrative of the flow (what calls what, and why)
- Suggested next steps for changes or debugging

## Safety
- Prefer reading/searching before editing
- Avoid broad refactors while exploring; propose minimal, reversible changes
