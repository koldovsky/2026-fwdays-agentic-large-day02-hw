# /review-code

Review the provided changes using this repo’s conventions and constraints.

## Inputs
- A PR link or branch name, or pasted diff
- Optional: files/areas to focus on

## Process
1. Inspect the diff and identify the intent of changes.
2. Check project guardrails:
   - No new npm deps without explicit approval
   - Excalidraw architecture: actionManager-driven state (no Redux/Zustand), canvas rendering (no React DOM drawing)
   - TypeScript strict: no `any`, no `@ts-ignore`
   - If touching protected files, call it out explicitly and require full test suite + manual QA
3. Validate code conventions:
   - Components are functional + hooks, named exports, `{ComponentName}Props`
   - `import type` used for type-only imports
   - File naming and placement matches module patterns
4. Evaluate risk areas (if relevant):
   - Collaboration/data/encryption: don’t log secrets, validate untrusted payloads, preserve E2E invariants
5. Provide feedback in this format:
   - **Summary** (1–3 bullets)
   - **Must fix** (blocking issues)
   - **Should fix** (important improvements)
   - **Nice to have** (optional)
   - **Test plan** (what to run / verify)

## Output template
## Summary
- ...

## Must fix
- ...

## Should fix
- ...

## Nice to have
- ...

## Test plan
- ...
