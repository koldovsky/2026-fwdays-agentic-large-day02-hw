# Review Code

Review the selected code or current file for Excalidraw-specific issues.

## Instructions

Analyze the code and check for:

1. **Architecture violations**
   - Direct state mutations outside of the Action System
   - Element property mutations without `newElementWith()`
   - Cross-package import violations (e.g., `packages/common` importing from `packages/excalidraw`)

2. **Security concerns**
   - Unsanitized URLs (missing `sanitizeUrl()` from `@braintree/sanitize-url`)
   - Use of `eval()`, `innerHTML`, or `dangerouslySetInnerHTML`
   - XSS vectors in SVG export or clipboard handling

3. **Convention violations**
   - Hardcoded user-facing strings (should use `t()` for i18n)
   - Missing TypeScript types or use of `any`
   - Incorrect naming conventions

4. **Testing gaps**
   - New actions without corresponding tests
   - Missing edge case coverage

5. **Do-not-touch awareness**
   - Changes to critical files (`App.tsx`, `store.ts`, `restore.ts`, rendering files) should be flagged as high-risk

Output a structured review with severity levels: 🔴 Critical, 🟡 Warning, 🟢 Info.

## How to verify

1. Run `yarn test:typecheck` — TypeScript should report no new errors in reviewed files
2. Run `yarn test:code` — ESLint should pass for reviewed files
3. Search for direct element mutations: `grep -rn "element\.\(x\|y\|width\|height\) =" <file>` — should find none
4. Search for unsanitized URLs: `grep -rn "href\|src=" <file>` — check that `sanitizeUrl()` is applied
5. Search for hardcoded strings: `grep -n '"[A-Z][a-z]' <file>` — user-visible text should use `t()`
6. PASS = no Critical issues found; FAIL = at least one Critical issue present
