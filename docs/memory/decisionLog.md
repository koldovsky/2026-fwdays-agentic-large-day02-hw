# Decision Log

Use this file for **non-obvious** behaviors, risky refactors, and intentional tradeoffs. Each entry should name files or symbols when possible.

## Template (copy for new entries)

- **Topic:**
- **Files / area:**
- **Observed behavior:**
- **Risk if changed:**
- **Recommendation:**

## Day 2 — workflow decisions

- **Memory Bank location:** Canonical files live under `docs/memory/`. Maintenance steps are in [README.md](./README.md) and enforced via the **memory-bank-update** skill so post-change sessions stay accurate.

## Upstream behaviors to preserve (spot-check before refactors)

- App lifecycle, import overrides, storage sync, and export timing in `excalidraw-app/` (especially around visibility, collaboration mode, and pending file loads). When you touch these flows, add a dated entry here with specifics.

## Related docs

- [System Patterns](./systemPatterns.md)
- [Active Context](./activeContext.md)
