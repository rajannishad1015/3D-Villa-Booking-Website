# UI Component Specification: Multi-Level 2D Interactive Floor Plan (`UI_CMP_InteractiveFloorPlan`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_InteractiveFloorPlan`
- **Status:** `Specified`
- **Owner:** Agent 2
- **Upstream References:** `PRD.md` (`FR-006`), `INFORMATION_ARCHITECTURE.md`, `contracts/object-mapping.json`

## 1. Component Purpose
Provides an architectural, vector-crisp 2D Floor Plan widget allowing visitors to switch between **Ground Floor**, **First Floor**, and **Terrace Floor**, see where they currently stand inside the villa, and click any room or exterior deck to teleport the 3D camera directly there.

## 2. Functional Requirements
- **[CMP-F1]:** Render 3 floor tabs: **Ground Floor**, **First Floor**, and **Terrace Floor** (optionally displaying area labels strictly aligned with locked `ADR-003`).
- **[CMP-F2]:** Render clean, accessible inline SVG floor diagrams derived directly from Agent 1's actual villa footprint (`3D_MOD_VillaShell`), complete with North compass arrow matching the concept board.
- **[CMP-F3]:** Display clickable room markers synced to `contracts/object-mapping.json -> zones` and highlight the currently active room + directional camera cone indicator.
- **[CMP-F4]:** Automatically switch active floor tab whenever the user flies to a zone on a different level via HUD or Hotspots.
- **Out of Scope:** Editing floor plans or measuring arbitrary distances in v1.

## 3. Visual Appearance
- Elevated dark glass card (`hudGlassElevated`, `borderRadius: radii.lg`, `hudBorderSubtle`).
- Crisp architectural blueprint SVG strokes in `warmIvory` (walls), `amberWood` (active room highlight & camera cone), `twilightNavy` (pool water), `botanicalOlive` (garden planters).
- Layer: `zIndex.floorPlanPanel = 40`.

## 4. Layout & Spacing
- Desktop: Floating collapsible card (`360px` wide × auto height) docked bottom-right above `hudSafeInsetDesktop`.
- Mobile: Bottom sheet (`100vw`, max height `62dvh`) with drag/close header.

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Floor Tab Label | `typography.scale.labelCaps` | `0.75rem / 0.6875rem` | 1 |
| SVG Room Callout | `typography.scale.caption` | `0.75rem` | 1 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Floor Tab Active | `colors.text.accentGold` + underline | >= 4.5:1 | Solid elevated dark glass surface (`0.86` alpha). |
| Room Pin Markers | `colors.brandPalette.amberWood` + ivory core | >= 3:1 | High visibility against charcoal plan lines. |

## 7. 3D Asset Dependencies
- SVG room coordinates calibrated accurately to `3D_MOD_VillaShell` and `3D_MOD_PoolAndTerrace` orthographic top-down plans exported/verified by Agent 1.

## 8. Camera Requirements
- Clicking a room marker invokes `setActiveZone(zoneId)` and smoothly flies the 3D camera to the matching Blender `CAM_*`.
- Subscribes throttled (e.g. `10 Hz` or on settle) to camera yaw to orient the subtle FOV cone icon accurately.

## 9. Animation Specifications
- `420ms` drawer open/collapse transition; `200ms` cross-fade between Ground / First / Terrace SVGs.

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Click | Floor Tab (`Ground`/`First`/`Terrace`) | Switches visible SVG floor blueprint | None until room selected |
| Click / `Enter` | Room Pin on SVG | Highlights room; auto-collapses sheet on mobile | Triggers smooth camera flight to zone |
| `Escape` Key | Open Panel | Closes floor plan panel | Restores full unobstructed view |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | Collapsible floating card bottom-right (collapsed or compact toggle on entry). | Clicks isolated from canvas. |
| Tablet (768-1279px) | Slide-over right card (`340px`). | Auto-closes if Hotspot Inspector opens. |
| Mobile (<=767px) | Bottom sheet modal; auto-closes upon room selection so user watches 3D flight cleanly. | `overscroll-behavior: contain`. |

## 12. Loading States
- Inline lightweight SVG renders instantaneously with zero external image wait.

## 13. Error & Fallback States
- Works identically in Static Fallback mode by switching the displayed architectural preview image per selected room.

## 14. Accessibility (A11y)
- Floor tabs use WAI-ARIA `role="tablist"`, `role="tab"`, `role="tabpanel"`.
- Every SVG room pin is an interactive `<button>` (or focusable `<g role="button" tabindex="0">`) with clear `aria-label="Go to Ground Floor Living Room"`.

## 15. Performance Requirements
- Inline SVG < 25 KB total across all 3 levels; never runs per-frame React state updates from `useFrame`.

## 16. Dependencies
- Zustand store, `contracts/object-mapping.json`.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** All 3 floor tabs render clean, crisp SVGs with North compass indicator and clickable room pins.
- **[AC-2]:** Clicking any room pin flies 3D camera accurately to that room and syncs `UI_CMP_NavigationHUD`.
- **[AC-3]:** Switching rooms from Navigation HUD automatically flips the Floor Plan tab to the matching level.
