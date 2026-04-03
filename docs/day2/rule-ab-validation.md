# Rule A/B validation (Day 2)

Canonical A/B write-up for CodeRabbit and grading: **[docs/ab-validation.md](../ab-validation.md)** (required path in `.coderabbit.yaml`).

The sections below mirror that document for convenience when browsing `docs/day2/`.

---

## Method

1. **Test A (baseline)** — rule disabled (e.g. `*.mdc.off`); new chat.
2. **Test B (with rule)** — rule enabled; new chat; same prompt.
3. Compare outputs: state approach, exports, types, tests.

---

## A/B #1 — `architecture.mdc`

See **Test 1** in [docs/ab-validation.md](../ab-validation.md).

---

## A/B #2 — `conventions.mdc`

See **Test 2** in [docs/ab-validation.md](../ab-validation.md).

---

## Quick replication

- Toggle a rule: rename between `foo.mdc` and `foo.mdc.off`, start a **new** chat, reuse the same prompt.
- Restore `.mdc` after documenting so the team keeps rules on by default.
