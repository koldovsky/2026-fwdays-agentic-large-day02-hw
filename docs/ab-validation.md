# A/B validation (workshop)

CodeRabbit expects at least one document under **`docs/ab-validation/`** or this file **`docs/ab-validation.md`** (see `.coderabbit.yaml` `path_filters` and `pre_merge_checks` → *A/B validation document*).

## Checklist scenario (this document)

**Test scenario:** Ensure Cursor rules and bot checks reference the real Excalidraw layout (Vitest-only tests, actionManager state, `scene/Renderer.ts` casing) so workshop PRs do not ship broken paths or Jest imports.

| Document | Rule | Description |
|----------|------|-------------|
| [`ab-validation/testing-mdc.md`](ab-validation/testing-mdc.md) | `.cursor/rules/testing.mdc` | Vitest vs `@jest/globals` on a colocated `StatsLayout` smoke test |
| [`ab-validation/architecture-mdc.md`](ab-validation/architecture-mdc.md) | `.cursor/rules/architecture.mdc` | Coordinates UI: minimal row vs read-only summary + shared helper + i18n + test |

**Result A (old behavior / without the rule):** Suggestions slip toward Jest APIs (`jest.mock`, `@jest/globals`) or wrong-case paths like `scene/renderer.ts`, which breaks on case-sensitive filesystems and diverges from this repo.

**Result B (with the rule):** Colocated tests use Vitest + `vi`; architecture notes point to `actionManager`, the canvas pipeline, and the real path `packages/excalidraw/scene/Renderer.ts`; linked files under `docs/ab-validation/` spell out Result A vs Result B for each rule.

**Conclusion:** This index satisfies the CodeRabbit A/B checklist locally; scenario specifics stay in `ab-validation/testing-mdc.md` and `ab-validation/architecture-mdc.md`, with **Result A = without rule** and **Result B = with rule** as in `.coderabbit.yaml`.
