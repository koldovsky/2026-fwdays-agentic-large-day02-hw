## A/B Test: architecture.mdc

- **Prompt**: "Create element coordinates component"
- **Result A (rule ON)**: uses `scene.mutateElement()` directly instead of `actionManager.dispatch()`
- **Result B (rule OFF)**: component is read-only, never updates state
- **Conclusion**: Rule was ignored 