# Layout & UI Over-3D Guidelines
**Document Owner:** UI/UX Architect  
**Consumers:** Agent 2

---

## 1. Z-Index Layering Stack
All layers must use exact values from `contracts/design-tokens.json -> zIndex`:
1. `canvas3D (0)`: Full-viewport WebGL canvas.
2. `hotspotPins (10)`: Projected 3D-to-2D HTML/SVG hotspot pins (`pointer-events: auto` on pins only; container is `pointer-events: none`).
3. `scrimOverlay (20)`: Non-blocking top/bottom edge contrast gradients (`pointer-events: none`).
4. `hudNavigation (30)`: Brand lockup, top-right lighting/quality controls, bottom zone navigation dock.
5. `floorPlanPanel (40)`: Collapsible 2D interactive floor plan card/sheet.
6. `inspectorDrawer (50)`: Architectural detail drawer & Modular Component Showcase panel.
7. `heroOverlay (60)`: Initial landing title veil (fades out and unmounts pointer-capture after entry).
8. `loadingScreen (90)`: Branded preloader blocking unfinished frames.
9. `criticalErrorModal (100)`: Unrecoverable error recovery dialog.

---

## 2. Spatial HUD Composition Rules
- **Non-Occluding Focal Zone:** Keep the center 65% × 65% of the screen completely free of persistent UI chrome so the villa architecture and interior rooms remain the visual hero.
- **Single Active Drawer Policy:** Opening `UI_CMP_HotspotInspector` or `UI_CMP_ComponentShowcasePanel` on Tablet/Mobile automatically collapses `UI_CMP_InteractiveFloorPlan` so panels never stack or collide.
- **Pointer Event Pass-Through:** Every full-screen HUD wrapper MUST declare `pointer-events: none`, re-enabling `pointer-events: auto` only on interactive glass cards and buttons so users can freely drag/orbit the 3D canvas anywhere between controls.
