---
name: codebase-explore
description: Maps an unfamiliar area of the codebase read-only—entry points, data flow, key files, and cross-package dependencies—and returns a structured summary plus follow-up file list. Use when the user asks to explore or investigate code, trace how a feature works, or understand a module or file pattern before changing anything.
---

# Codebase Explorer

## When to use

- **Explore** or **investigate** a directory, feature, or pattern.
- **How does X work?** (behavior, pipeline, or ownership of X).
- Any request to **understand** an area **before** editing (pair with implementation skills afterward).

## Inputs

- **Area of interest** — module path, feature name, or glob / file pattern (from the user or from `@folder` / `@codebase` attachments).

## Steps

1. **Locate scope** — Use attached `@folder` / `@codebase`, repo layout ([AGENTS.md](../../../AGENTS.md)), `glob_file_search`, `grep`, or semantic search to list candidate files.
2. **Read orientation** — Open `README.md`, `AGENTS.md` section, or top-of-file / package comments in that area.
3. **Map responsibilities** — For each important file: one-line role (what it owns, not every export).
4. **Trace data flow** — **Entry → processing → output** (UI event, API, CLI, job, etc.); note side effects (network, storage, state).
5. **Dependencies** — List significant **imports** from other workspace packages (`@excalidraw/*`, `excalidraw-app` vs `packages/*`) and major external libraries.
6. **Ground truth** — Cite or paraphrase what the code actually does; flag **uncertainty** where behavior is unclear without running the app.

## Outputs

Deliver a short **summary** with:

- **Purpose** — what this area is for.
- **Key files** — path + responsibility.
- **Data flow** — entry → processing → output (bullet list or numbered).
- **Dependencies** — internal packages and notable externals.

Then add **Related files for deeper dives** — ordered list of paths worth opening next (tests, types, callers).

## Safety

- **Read-only** — Do **not** create, edit, delete, or format repository files during exploration.
- **No speculative refactors** — Suggestions belong in prose, not in the filesystem.
- **Verify** — Prefer quotes or line-backed descriptions from read files over assumptions.
