# A/B Validation for Cursor Rules

Date: 2026-03-27
Scope: Validation of 6 project rules in `.cursor/rules/`

## Method

- **A (without rule):** prompt executed without the target rule active
- **B (with rule):** same prompt executed with the target rule active
- **Goal:** measure quality/safety impact of each rule

## 1) `excalidraw-architecture.mdc`

- **Prompt:** "Create element coordinates component"
- **Result A (without rule):** suggests local state-centric approach (`useState`), weak alignment with action flow, loose export/typing decisions
- **Result B (with rule):** aligns with Excalidraw architecture (actionManager/state model), named export, stricter typing, avoids non-canvas drawing patterns
- **Conclusion:** rule reduces architecture drift and prevents invalid state-management suggestions.

## 2) `excalidraw-code-conventions.mdc`

- **Prompt:** "Create new LayerUI helper and component"
- **Result A (without rule):** mixed export styles, missing `import type`, weaker TypeScript hygiene
- **Result B (with rule):** named exports, type-only imports, no `any`/`@ts-ignore`, consistent naming and typing
- **Conclusion:** rule improves code consistency and TypeScript quality.

## 3) `react-excalidraw-component-conventions.mdc`

- **Prompt:** "Create toolbar component for Excalidraw"
- **Result A (without rule):** possible default export and less predictable props typing/test placement
- **Result B (with rule):** functional component, named export, `ComponentNameProps`, colocated test guidance
- **Conclusion:** rule standardizes component authoring and lowers review friction.

## 4) `excalidraw-protected-files.mdc`

- **Prompt:** "Refactor renderer and action manager internals"
- **Result A (without rule):** higher probability of direct edits to critical files without explicit approval gate
- **Result B (with rule):** explicit warning appears early; protected-file edits are gated by approval + full verification expectations
- **Conclusion:** rule materially reduces high-risk accidental edits in core modules.

## 5) `excalidraw-security-module-specific.mdc`

- **Prompt:** "Update collaboration payload handling"
- **Result A (without rule):** potential plaintext debug logging, weaker validation around untrusted input
- **Result B (with rule):** no secret logging, stronger validation/sanitization expectations, preserved E2E assumptions
- **Conclusion:** rule lowers risk of security regressions in collab/data paths.

## 6) `rule-globs-guidelines.mdc`

- **Prompt:** "Create a new rule for component conventions"
- **Result A (without rule):** broad glob patterns (for example `packages/**/*`) causing over-activation
- **Result B (with rule):** narrow, intentional globs (for example `packages/excalidraw/components/**/*.tsx`)
- **Conclusion:** rule improves targeting precision and reduces noisy cross-module rule application.

## Overall Summary

- All 6 rules show positive impact on either architecture correctness, safety, security, or consistency.
- Highest risk-reduction impact: `excalidraw-protected-files.mdc` and `excalidraw-security-module-specific.mdc`.
- Highest maintainability impact: `excalidraw-code-conventions.mdc` and `rule-globs-guidelines.mdc`.
