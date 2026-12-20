# Responsive Design & Multi-Device Requirements
**Document Owner:** Frontend / UX Architect  
**Consumers:** Agent 2 (Layout & Controls) & Agent 1 (Camera Framing Reference)

---

## 1. Breakpoint Tiers (Synced with `contracts/design-tokens.json`)

| Tier | Viewport Width | Target Devices | Default GPU Tier Expectation |
|---|---|---|---|
| **Wide Desktop** | ≥ 1600px | 2K/4K monitors | `HIGH` |
| **Standard Desktop** | 1280px – 1599px | Laptops, standard desktops (Primary QA: `1440×900`) | `HIGH` / `MEDIUM` |
| **Tablet** | 768px – 1279px | iPad / Android tablets (Portrait & Landscape) | `MEDIUM` |
| **Mobile** | ≤ 767px | Smartphones (Primary QA: `390×844` iOS/Android) | `MEDIUM` / `LOW` |

---

## 2. Layout & HUD Adaptation Rules

| UI Element | Desktop (≥ 1280px) | Tablet (768–1279px) | Mobile (≤ 767px) |
|---|---|---|---|
| **3D Canvas** | `100vw × 100dvh` full-bleed fixed viewport. | `100vw × 100dvh` full-bleed. | `100vw × 100dvh` (`dvh` prevents mobile browser URL bar clipping). |
| **Navigation HUD** | Top-left brand badge, top-right lighting/settings pills, bottom-center floating glass zone dock. | Compact bottom zone dock with horizontal scroll if needed. | Minimal top bar (Brand + Menu icon); bottom compact horizontal pill bar for zones; settings tucked into popover. |
| **Interactive Floor Plan** | Floating collapsible glass card anchored bottom-right (`360px` wide). | Slide-over panel from right (`340px`). | Bottom-sheet modal (60% height) closed by default so 3D canvas stays unobstructed. |
| **Hotspot Inspector Drawer** | Right-side glass drawer (`380px` wide) leaving left 70% of 3D scene clear. | Right-side overlay drawer (`340px`). | Bottom sheet with swipe-to-dismiss handle and visible close button. |
| **3D Camera Framing** | Native Blender 16:9 vertical FOV (~39°–45°). | +4° vertical FOV compensation in portrait orientation. | `+8°` vertical FOV boost (`cameraRig.mobileFovBoostDeg`) so the wide villa facade stays fully inside portrait screens without clipping the palms or carport. |

---

## 3. Touch, Pointer & Scroll Arbitration
- **Pointer Targets:** Minimum interactive touch target size is `44×44px` on mobile/tablet (WCAG 2.5.5).
- **Preventing Scroll Traps:** Because the viewport is a full-screen 3D spatial app (`overflow: hidden` on root), single-finger drag smoothly orbits the camera within clamped bounds and two-finger pinch zooms smoothly. Whenever a bottom-sheet drawer (`InteractiveFloorPlan` or `HotspotInspector`) is open, touch-scroll events are captured strictly inside the drawer (`overscroll-behavior: contain`) and do NOT rotate the 3D villa underneath.
- **Orientation Change:** Rotating a mobile device between portrait and landscape smoothly recalculates canvas aspect ratio and FOV boost without resetting the user's active zone or lighting mode.
