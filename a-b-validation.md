## A/B Test: architecture.mdc

- **Prompt**: "Create element coordinates component"
- **Result A (rule ON)**: uses `actionManager.dispatch()
- **Result B (rule OFF)**: uses `scene.mutateElement()` directly instead of `actionManager.dispatch()`
- **Conclusion**: Rule was used  