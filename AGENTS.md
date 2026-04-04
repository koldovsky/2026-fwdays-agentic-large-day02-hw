# AGENTS.md

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Development Workflow

1. **Package Development**: Work in `packages/*` for editor features
2. **App Development**: Work in `excalidraw-app/` for app-specific features
3. **Testing**: Always run `yarn test:update` before committing
4. **Type Safety**: Use `yarn test:typecheck` to verify TypeScript

## Development Commands


<CodeBlockWrapper>

```bash
yarn test:typecheck  # TypeScript type checking
yarn test:update     # Run all tests (with snapshot updates)
yarn fix             # Auto-fix formatting and linting issues
```

</CodeBlockWrapper>

## Architecture Notes

### Package System

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration

# MemoryBank

## What is MemoryBank

MemoryBank is a set of structured markdown files in `docs/memory/` that preserve project knowledge across sessions. The agent has **no persistent memory between conversations** — these files ARE the memory.

## Files and their purpose

| File | Purpose | Update frequency |
|------|---------|-----------------|
| `projectbrief.md` | Project overview, repo structure, tech stack | Rarely — only on major structural changes |
| `techContext.md` | Versions, commands, configs, CI/CD details | When dependencies or tooling change |
| `systemPatterns.md` | Architecture patterns, module relationships, rendering pipeline | When architectural patterns are added/modified |
| `productContext.md` | UX goals, user scenarios, UI architecture | When product features change |
| `activeContext.md` | Current focus, git state, next steps | **Every session** — this is the working scratchpad |
| `decisionLog.md` | ADRs and key architectural decisions | When a non-trivial decision is made |
| `progress.md` | Task/step completion tracking | When tasks are completed or status changes |

## Update protocol

**On EVERY project change** (new feature, bug fix, refactor, config change, new decision), update the relevant MemoryBank files:

1. **Read `activeContext.md` first** at the start of each session to understand current state
2. **During work** — accumulate changes mentally
3. **After completing a task** — update the relevant files:
   - Changed architecture? → `systemPatterns.md` + `decisionLog.md`
   - Changed dependencies/tooling? → `techContext.md`
   - Changed product features? → `productContext.md`
   - Made a non-trivial decision? → `decisionLog.md` (new ADR entry)
   - Completed a task? → `progress.md`
   - **Always** update `activeContext.md` with current state and next steps

## Rules

- Each file MUST stay under 200 lines — trim old/irrelevant content when approaching the limit
- All facts MUST be verified against source code — never guess
- Use structured format: headings, tables, bullet points
- `activeContext.md` should reflect the truth of `git status` and current work focus
- Decision log entries follow the pattern: Context → Decision → Consequences
- NEVER delete a MemoryBank file — only update its contents