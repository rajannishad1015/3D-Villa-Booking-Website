# UI Component Specification: Spatial Navigation HUD (`UI_CMP_NavigationHUD`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_NavigationHUD`
- **Status:** `Specified`
- **Owner:** Agent 2
- **Upstream References:** `PRD.md` (`FR-004`, `FR-010`, `FR-011`), `contracts/object-mapping.json`, `contracts/scene-configuration.json`

## 1. Component Purpose
Provides persistent, non-intrusive spatial navigation across all 7 villa zones, alongside quick toggles for **Twilight / Daylight** lighting, **2D Floor Plan**, **3D Hotspots visibility**, and **GPU Quality Tier** controls.

## 2. Functional Requirements
- **[CMP-F1]:** Dynamically render all zone pills from `contracts/object-mapping.json -> zones` (Exterior Hero, Infinity Pool, Living Room, Kitchen & Dining, Master Suite, Terrace Lounge, Overview).
- **[CMP-F2]:** Highlight the currently active zone and show a subtle indicator while a camera flight or lazy interior chunk is streaming.
- **[CMP-F3]:** Provide top-right compact glass pill toggles for: Lighting Mode (`Twilight` / `Daylight`), Floor Plan drawer toggle, Hotspot Pins on/off, Quality selector (`High` / `Medium` / `Low`), and Reset Camera View.
- **Out of Scope:** Detailed material descriptions or room-by-room floor blueprints (handled by Floor Plan & Inspector drawers).

## 3. Visual Appearance
- Translucent dark glass pills (`hudGlassPrimary` + `14px` backdrop blur + `hudBorderSubtle`).
- Active zone pill accented with `hudBorderActive` and `text.accentGold`.
- Layer: `zIndex.hudNavigation = 30`.

## 4. Layout & Spacing
- Wrapper `pointer-events: none`; interactive bars `pointer-events: auto`.
- Top-left: Minimal Villa wordmark (click returns to `ZONE_EXTERIOR_HERO`).
- Top-right: Utility control cluster.
- Bottom-center: Floating horizontal zone dock (`gap: spacing.xs`, padding `6px`).

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Zone Pill Label | `typography.scale.labelCaps` | `0.75rem / 0.6875rem` | 1 (nowrap) |
| Utility Tooltip | `typography.scale.caption` | `0.75rem` | 1 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Inactive Pill Text | `colors.text.secondary` on `hudGlassPrimary` | >= 4.5:1 | Glass opacity ≥ 0.72 guarantees readability over pool glow. |
| Active Pill Text | `colors.text.accentGold` + gold border | >= 4.5:1 | High visual clarity without bright solid fill boxes. |

## 7. 3D Asset Dependencies
- Reads `zones[]` from `contracts/object-mapping.json`; waits for interior chunk readiness if user selects an interior zone before background stream finishes.

## 8. Camera Requirements
- Selecting any zone dispatches `setActiveZone(zoneId)` triggering smooth camera flight to `CAM_*` / `TARGET_*`.
- Reset button returns camera to the active zone's default framing.

## 9. Animation Specifications
- `160ms` pill hover/active indicator transition; `320ms` initial HUD reveal after Hero dismissal.

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Click / `Enter` | Zone Pill | Updates `activeZoneId` + URL query `?zone=...` | Smooth flight to `CAM_*` |
| Click | Twilight/Day Toggle | Toggles `lightingPreset` | Cross-fades HDRI, key light, exposure & LED emissive strength |
| Click | Floor Plan Icon | Toggles `isFloorPlanOpen` | None (syncs active room pin) |
| Click | Quality Option | Sets `gpuTierOverride` | Reconfigures pixel ratio, shadows, reflections & bloom |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | All 7 zone pills visible in one sleek centered dock. | Mouse click / keyboard arrows. |
| Tablet (768-1279px) | Horizontally scrollable snap dock with subtle fade edges. | Swipe horizontally on dock (`overscroll-behavior-x: contain`). |
| Mobile (<=767px) | Compact top bar (Logo + Floor Plan + Settings menu); bottom horizontally scrollable pill strip (`44px` tap height). | Horizontal swipe scrolls dock without orbiting 3D scene. |

## 12. Loading States
- If user clicks an interior zone while its chunked `.glb` is still downloading, shows subtle spinner inside that pill until ready, then executes camera flight.

## 13. Error & Fallback States
- In WebGL Fallback mode, zone pills seamlessly switch the displayed static architectural preview image instead of crashing.

## 14. Accessibility (A11y)
- `<nav aria-label="Villa spatial zones">`, `aria-current="location"` on active zone pill, `aria-pressed` on toggle buttons, full keyboard `Tab` + `ArrowLeft`/`ArrowRight` navigation.

## 15. Performance Requirements
- Memoized sub-controls subscribing narrowly to Zustand slices so 60 FPS camera updates never trigger HUD re-renders.

## 16. Dependencies
- `lucide-react` icons, Zustand store, `contracts/object-mapping.json`.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** Clicking all 7 zone pills smoothly flies to each corresponding Blender camera with zero wall clipping.
- **[AC-2]:** Twilight/Daylight toggle visibly updates HDRI, key light, and cove LED intensity cleanly.
- **[AC-3]:** Mobile 390px horizontal zone bar scrolls smoothly without rotating the 3D scene beneath it.
