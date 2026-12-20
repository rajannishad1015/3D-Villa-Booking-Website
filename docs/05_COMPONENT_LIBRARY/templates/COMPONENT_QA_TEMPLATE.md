# Component QA Sign-Off Checklist
- **Component ID:** `3D_MOD_*` | `3D_ASM_*` | `UI_CMP_*`
- **Owner:** Agent 1 | Agent 2
- **Date / Asset Version:** `YYYY-MM-DD` / `vX.Y.Z`

## Checklist
- [ ] **Spec Compliance:** All sections of the registered `*_SPEC.md` verified implemented.
- [ ] **Contract Sync:** All IDs match `component-registry.json` and `object-mapping.json`.
- [ ] **Budget Compliance:** Measured triangles/VRAM (Agent 1) or FPS/bundle/memory disposal (Agent 2) within hard limits.
- [ ] **Visual Inspection:** Preview render (Agent 1) or Desktop 1440px + Mobile 390px live browser screenshot (Agent 2) inspected with zero visual defects.
- [ ] **Error Hygiene:** Zero Blender export errors / zero TypeScript, console, or WebGL errors.
- [ ] **Accessibility & Fallbacks (Agent 2):** Keyboard navigation, WCAG AA contrast, reduced-motion, and error/fallback state tested.

## Measured Evidence & Notes
- [Record observed metrics and screenshot paths here.]
