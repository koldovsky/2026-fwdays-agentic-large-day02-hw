# review-code

Review the selected code (or current file) against this project's conventions and flag issues.

## Checklist

### Protected Files
- Is this a protected file (`Renderer.ts`, `restore.ts`, `manager.tsx`, `types.ts`, `encryption.ts`)? If yes, warn immediately.

### TypeScript
- Avoid introducing new `any` and `@ts-ignore`
- `import type` used for type-only imports
- Strict mode compliance

### Conventions
- Functional components + hooks only (no class components unless `App`, `Collab`, or `TopErrorBoundary`)
- Props type named `{ComponentName}Props`
- Prefer named exports for new modules; follow existing local patterns where default exports already exist
- File naming: kebab-case for utilities, PascalCase for components

### Architecture
- State updates via `actionManager` — not direct Redux/Zustand/MobX
- Elements mutated only through `mutateElement()` — never directly
- Dependencies flow inward: app → excalidraw → element → common/math
- No new npm packages without approval

### Math Package (if applicable)
- Uses branded types (`GlobalPoint`, `LocalPoint`) — not plain arrays or `{ x, y }`
- Factory functions (`pointFrom`, `vector`, `lineSegment`) — not raw casts
- Generic over `GlobalPoint | LocalPoint` — never hardcoded
- No deprecated `GlobalCoord` / `LocalCoord` in new code

### Security
- No secrets, API keys, or encryption keys in code or logs
- Encryption key stays in URL fragment — never in query params or request body
- Embeddable URL validation not bypassed
- No `javascript:` or `data:` URLs in hyperlinks

### Actions (if applicable)
- `captureUpdate` set correctly: `IMMEDIATELY` / `EVENTUALLY` / `NEVER`
- `trackEvent` included for analytics
- Returns proper `ActionResult`

## Output Format

For each issue found:
- 🔴 **Critical**: Must fix — breaks conventions or introduces a bug
- 🟡 **Warning**: Should fix — deviates from patterns or may cause issues
- 🟢 **Suggestion**: Nice to have — minor improvement

If no issues are found, state that explicitly and list any residual risks/testing gaps.
End with a summary: total issues by severity and which "How to Verify" steps to run (`yarn test:typecheck`, `yarn test:code`, `yarn test:other`, and relevant targeted tests).
