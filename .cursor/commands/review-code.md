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
