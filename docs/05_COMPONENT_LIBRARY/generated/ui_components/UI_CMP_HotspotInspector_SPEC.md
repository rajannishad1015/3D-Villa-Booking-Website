# UI Component Specification: 3D Hotspots & Architectural Detail Drawer (`UI_CMP_HotspotInspector`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_HotspotInspector`
- **Status:** `Specified`
- **Owner:** Agent 2 (3D Dependencies: Agent 1 `HOTSPOT_*` & `INT_*`)
- **Upstream References:** `PRD.md` (`FR-007`, `FR-009`), `CONTENT_STRATEGY.md`, `contracts/object-mapping.json`

## 1. Component Purpose
Projects sleek, interactive spatial pins onto Blender `HOTSPOT_*` anchors across the villa (Marble Facade, Living Sofa, Garage Door, Sliding Glass, Infinity Pool, Chandelier) and opens a refined Architectural Detail Drawer showing verified descriptions, PBR material tags, and interactive triggers (such as opening the garage or sliding glass doors).

## 2. Functional Requirements
- **[CMP-F1]:** Project every active zone's `HOTSPOT_*` world position into 2D viewport screen space with frustum/occlusion checks so off-screen or behind-wall pins gracefully fade out.
- **[CMP-F2]:** Hovering a pin (or its paired `INT_*` mesh) reveals a concise glass tooltip label; clicking focuses the hotspot's `focusCamera` and opens the right-side Architectural Detail Drawer.
- **[CMP-F3]:** For hotspots with a `linkedAnimation` (`ANIM_GarageDoor_Open`, `ANIM_SlidingGlass_Open`), render an explicit interactive action button (`Open Garage Door` / `Close Garage Door`).
- **[CMP-F4]:** For `HS_LIVING_SOFA`, provide a prominent button (`Inspect Modular Assembly`) launching `UI_CMP_ComponentShowcasePanel`.
- **Out of Scope:** Fabricated pricing, purchase carts, or external affiliate links.

## 3. Visual Appearance
- **3D Pins:** Minimal `28px` dark glass circular badge with `1.5px` warm-gold ring and subtle center dot; expands slightly (`1.12×`) on hover/focus.
- **Detail Drawer:** `380px` wide dark translucent glass panel (`hudGlassElevated`) showing hotspot title, category tag, verified architectural description, PBR material chips (`MAT_*` human labels), and interactive animation controls.
- Layers: Pins at `zIndex.hotspotPins = 10`, Drawer at `zIndex.inspectorDrawer = 50`.

## 4. Layout & Spacing
- Desktop Drawer: Fixed right panel (`width: 380px`, `top: 84px`, `bottom: 96px`, `right: 32px`), rounded `radii.lg`.
- Mobile Drawer: Bottom sheet (`100vw`, max height `55dvh`).

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Drawer Title | `typography.scale.headingLg` | `1.75rem / 1.375rem` | 2 |
| Material Chip | `typography.scale.labelCaps` | `0.6875rem` | 1 |
| Description | `typography.scale.bodyMd` | `0.9375rem / 0.875rem` | 5 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Pin Ring & Dot | `colors.text.accentGold` on `hudGlassElevated` | >= 4.5:1 | Solid dark core makes pins readable even over white Calacatta marble. |
| Drawer Body | `colors.text.secondary` on `hudGlassElevated` | >= 6:1 | High legibility over any 3D backdrop. |

## 7. 3D Asset Dependencies
- Exact `HOTSPOT_*` empties, `INT_*` proxies, `focusCamera`/`focusTarget` pairs, and `ANIM_*` clips from `contracts/object-mapping.json`.

## 8. Camera Requirements
- Selecting a hotspot smoothly flies to `focusCamera` / `focusTarget` (if specified). Closing the drawer smoothly returns to the parent zone's camera anchor.

## 9. Animation Specifications
- Triggers `ANIM_GarageDoor_Open` and `ANIM_SlidingGlass_Open` in ping-pong mode via `THREE.AnimationMixer`.
- Pin pulse disabled when `prefers-reduced-motion: reduce`.

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Hover | Pin / `INT_*` | Shows concise label tooltip | Subtle cursor pointer feedback |
| Click | Pin / `INT_*` | Opens Detail Drawer (`activeHotspotId`) | Flies camera to `focusCamera` |
| Click | Animation Toggle CTA | Updates button state (`Opening...` / `Close`) | Plays `ANIM_*` forward or reverse |
| Click / `Esc` | Close Button | Closes drawer (`activeHotspotId = null`) | Returns to zone camera |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | Right floating glass drawer (`380px`). | Independent vertical scroll inside drawer if needed. |
| Tablet / Mobile | Bottom sheet with swipe/tap close; touch targets ≥ `44×44px` around pins. | Prevents background canvas orbit while scrolling drawer. |

## 12. Loading States
- Pins stay hidden until the active asset chunk containing their `HOTSPOT_*` node is mounted and resolved.

## 13. Error & Fallback States
- If a contracted `HOTSPOT_*` node is unexpectedly missing in production, silently omit that pin and log a structured diagnostic warning (in development mode, surface a loud contract error banner).

## 14. Accessibility (A11y)
- All visible hotspots are mirrored in a semantic keyboard-accessible list (`<ul aria-label="Architectural points of interest">`), allowing keyboard users to inspect every hotspot without mouse raycasting.
- Drawer uses `role="dialog"`, `aria-modal="false"` (desktop) / `true` (mobile), traps/restores focus cleanly on close.

## 15. Performance Requirements
- Project 3D anchor coordinates using direct DOM `transform: translate3d(x, y, 0)` refs updated inside `useFrame` (NEVER calling `setState` 60 times per second!).

## 16. Dependencies
- Zustand store, `contracts/object-mapping.json`, `AnimationController`.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** All 6 hotspots track their exact Blender anchors smoothly during camera orbit with zero React re-render spikes.
- **[AC-2]:** Clicking Garage Door and Sliding Glass toggles animates the real Blender meshes smoothly open and closed.
- **[AC-3]:** Keyboard-only user can open, interact with, and close every hotspot drawer via `Tab`, `Enter`, and `Escape`.
