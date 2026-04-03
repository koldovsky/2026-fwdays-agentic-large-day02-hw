---
description: Security rules for Excalidraw — E2E encryption, data handling, and collaboration safety
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---

# Security Rules

## End-to-End Encryption

- All collaboration data sent over the network **must be encrypted** before transmission using the established E2E encryption primitives in `packages/excalidraw/src/data/encryption.ts`.
- Never log, expose, or serialize the raw encryption key to the DOM, console, or any analytics service.
- Encryption keys are embedded in URL fragment (`#key=…`) — never in the query string or request body, as fragments are not sent to the server.

## Input Sanitization

- Never use `dangerouslySetInnerHTML` without sanitizing with a trusted library (e.g., DOMPurify). Prefer avoiding it altogether.
- All external content (imported files, pasted SVGs, remote libraries) must be sanitized before being rendered or stored in state.
- When parsing JSON from external sources (`.excalidraw` files, collab messages), always validate the schema before use — never assume the shape is correct.

## Environment Variables & Secrets

- Never hardcode API keys, Firebase credentials, or secrets in source code.
- Use `import.meta.env.VITE_*` for client-side env vars — only values prefixed with `VITE_` are safe to expose to the browser.
- Values in `.env.production` must not be committed to the repository. Use CI secrets for production deployments.

## Dependency Hygiene

- Do not add new `devDependencies` or `dependencies` without checking for known vulnerabilities: run `yarn audit` first.
- Prefer well-maintained packages with a small attack surface. Avoid packages that require native binaries unless absolutely necessary.
- Peer dependencies for published packages (`packages/excalidraw`) must not pin exact versions — use ranges to avoid forcing consumers into insecure transitive versions.

## Third-Party Integrations

- Any new third-party script or SDK (analytics, error tracking) must be approved and must support Content Security Policy (CSP).
- Sentry integration is already present; do not add duplicate error-tracking SDKs.

## How to verify

1. `grep -rn "dangerouslySetInnerHTML" packages/ excalidraw-app/` — every hit must have a DOMPurify call on the same or previous line.
2. `grep -rn "console.log" packages/excalidraw/src/data/encryption.ts` — must return empty.
3. `grep -rn "VITE_" excalidraw-app/src/` — all occurrences must use `import.meta.env`, not `process.env`.
4. `yarn audit` — no critical or high vulnerabilities in direct dependencies.
