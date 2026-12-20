# UI Component Specification: Modular Component & Material Inspector (`UI_CMP_ComponentShowcasePanel`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_ComponentShowcasePanel`
- **Status:** `Specified`
- **Owner:** Agent 2 (3D Dependencies: Agent 1 `3D_MOD_LivingRoomSet`)
- **Upstream References:** `PRD.md` (`FR-008`), `3D_MOD_LivingRoomSet_SPEC.md`, `contracts/object-mapping.json`

## 1. Component Purpose
Brings the concept board's **Modular Component Breakdown (Sofa)** to life directly inside the 3D viewport: lets users smoothly toggle an **Exploded Assembly View** (`ANIM_Sofa_ExplodeView`), inspect all 6 individually modeled subcomponents (`Frame`, `Legs`, `Seat Cushions`, `Back Cushions`, `Left Armrest`, `Right Armrest`), highlight individual parts in 3D, and view the five core architectural PBR material swatches (`Marble`, `Wood`, `Metal`, `Fabric`, `Glass`).

## 2. Functional Requirements
- **[CMP-F1]:** Provide a primary toggle switch (`Assembled` ↔ `Exploded Assembly`) that plays `ANIM_Sofa_ExplodeView` smoothly forward or in reverse (plus optional smooth scrub slider `0%–100%`).
- **[CMP-F2]:** List all 6 verified sofa subcomponent nodes from `contracts/object-mapping.json -> hotspots[HS_LIVING_SOFA].subcomponentNodes`; hovering or clicking a list item subtly highlights that exact mesh in the 3D scene while dimming sibling parts slightly.
- **[CMP-F3]:** Display the verified PBR material specs applied to the selected subcomponent (`MAT_Fabric_WarmLinen`, `MAT_Wood_WalnutSatin`, `MAT_Metal_BrushedBrass`) alongside color/roughness metadata read from `asset-manifest.json`.
- **Out of Scope:** Runtime e-commerce pricing, SKU checkout, or unverified fabric color swaps not authored by Agent 1.

## 3. Visual Appearance
- Sleek right-side glass inspector drawer (`380px` wide on desktop, bottom sheet on mobile) matching `hudGlassElevated`.
- Interactive segmented control (`Assembled` | `Exploded`) + clean vertical list of 6 subcomponents with monospace node indicators and tactile circular material swatches.
- Layer: `zIndex.inspectorDrawer = 50`.

## 4. Layout & Spacing
- Same safe inset geometry as `UI_CMP_HotspotInspector` (replaces Hotspot Drawer cleanly when user enters Modular Inspection mode).

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Panel Heading | `typography.scale.headingLg` | `1.625rem / 1.375rem` | 1 |
| Subcomponent Label | `typography.scale.bodyMd` | `0.9375rem` | 1 |
| Material Swatch Meta | `fontFamilies.mono` | `0.75rem` | 1 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Active Part Row | `hudBorderActive` + `colors.text.accentGold` | >= 4.5:1 | Unmistakable active highlight synced with 3D mesh emissive rim. |

## 7. 3D Asset Dependencies
- Exact subcomponents in `GRP_Living_SofaAssembly`:
  - `MESH_Sofa_Frame`
  - `MESH_Sofa_Legs`
  - `MESH_Sofa_SeatCushions`
  - `MESH_Sofa_BackCushions`
  - `MESH_Sofa_ArmrestLeft`
  - `MESH_Sofa_ArmrestRight`
- Animation clip: `ANIM_Sofa_ExplodeView`.
- Camera anchor: `CAM_Detail_Sofa` / `TARGET_Detail_Sofa`.

## 8. Camera Requirements
- Automatically flies camera to `CAM_Detail_Sofa` with clean 360° local orbit clearance around the sofa (`minDistanceM: 1.8`, `maxDistanceM: 4.5`, clamped above floor slab).
- Exiting inspector smoothly re-assembles the sofa (`ANIM_Sofa_ExplodeView` reverse) and returns camera to `CAM_Interior_Living`.

## 9. Animation Specifications
- Supports both smooth one-click play (`2.2s`) and direct timeline scrubbing (`action.time = progress * duration`) for `ANIM_Sofa_ExplodeView`.
- Under `prefers-reduced-motion: reduce`, toggle jumps cleanly between `time = 0` (Assembled) and `time = duration` (Exploded).

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Toggle | `Exploded View` switch | `sofaExplodeState = 'EXPLODED'` | Plays `ANIM_Sofa_ExplodeView` forward to Frame 66 |
| Drag | Explode Scrub Slider | Updates `explodeProgress (0..1)` | Scrubs `AnimationAction.time` smoothly in real time |
| Hover / Click | Subcomponent Row | Highlights active subcomponent card | Applies subtle warm gold highlight tint to selected `MESH_Sofa_*` |
| Click / `Esc` | `Back to Living Room` | Closes showcase panel | Plays reverse assemble animation + returns camera to `CAM_Interior_Living` |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | Right glass panel (`380px`), unobstructed sofa centered slightly left of viewport midline. | Full 360° orbit on left canvas area. |
| Mobile (<=767px) | Collapsible compact bottom drawer (`42dvh` max) so exploded sofa remains fully visible in upper 58% of screen. | Touch slider smoothly scrubs explosion without orbiting canvas. |

## 12. Loading States
- Waits cleanly if `villa_interior_ground.glb` is still streaming before enabling inspector button.

## 13. Error & Fallback States
- If `ANIM_Sofa_ExplodeView` is missing or failed validation, disables explode toggle cleanly with clear notice while still listing verified subcomponent specs; in WebGL fallback mode, displays Agent 1's `previews/CAM_Detail_Sofa.png` exploded render.

## 14. Accessibility (A11y)
- Explode toggle (`role="switch"`, `aria-checked`), Scrub slider (`<input type="range" aria-label="Sofa exploded view separation">`), keyboard-selectable subcomponent buttons (`aria-pressed`).

## 15. Performance Requirements
- Mesh highlight uses lightweight material emissive scalar tweak (no cloning geometries or rebuilding shaders on hover). Restores original material properties strictly on panel exit/unmount.

## 16. Dependencies
- Zustand store, `AnimationController`, `contracts/object-mapping.json`.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** All 6 sofa subcomponent meshes highlight accurately in 3D when selected in the panel.
- **[AC-2]:** Toggling Exploded View and scrubbing 0%–100% smoothly separates all 6 parts with zero missing undersides or clipping.
- **[AC-3]:** Exiting panel cleanly restores assembled sofa and original material emissive values.
