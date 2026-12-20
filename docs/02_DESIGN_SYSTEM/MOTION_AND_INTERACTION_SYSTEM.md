# Motion, Choreography & Reduced-Motion System
**Document Owner:** Interaction Designer / 3D Architect  
**Consumers:** Agent 1 (NLA Animation Timing) & Agent 2 (Camera & UI Motion)

---

## 1. Core Motion Philosophy
Movement should feel like a **cinematic architectural steadicam**—unhurried, weighted, and damped, never bouncy, springy, or arcade-like.

---

## 2. Timing & Easing Matrix (Synced with `contracts/design-tokens.json`)

| Motion Type | Duration | Easing Curve | Notes |
|---|---|---|---|
| **Micro-Interactions** (button hover, hotspot pulse, active tab underline) | `160ms` | `uiStandard` | Subtle border luminance & scale (`1.0 → 1.04`). |
| **HUD Transitions** (fade hero veil, toggle lighting icon) | `320ms` | `uiStandard` | Cross-fade opacity + gentle `8px` translateY. |
| **Drawer / Floor Plan Open** | `420ms` | `uiStandard` | Slide from right (desktop) or bottom (mobile). |
| **Camera Flight — Same Floor / Adjacent Zone** | `1200ms` | `cameraSmooth` | Smooth position + target lookAt interpolation; disables user orbit drag mid-flight. |
| **Camera Flight — Cross-Floor / Exterior to Interior** | `1800–2200ms` | `cameraSmooth` | Uses waypoint clearance (never passes through opaque floors/roof slabs). |
| **Blender NLA Animations** (Garage Door, Sliding Glass, Exploded Sofa) | `1.5s–2.5s` at `30 FPS` | Smooth Ease-In-Out Bezier in Blender | Authored cleanly as NLA strips by Agent 1. |

---

## 3. Mandatory `prefers-reduced-motion` Parity
When the user's OS/browser sets `prefers-reduced-motion: reduce`:
1. **Camera Flights:** Replaced with an immediate (`0ms`) camera snap paired with a gentle `180ms` opacity cross-fade.
2. **Hotspot Pulsing & Ambient Sway:** Disabled; hotspot pins render as steady, high-contrast rings.
3. **Interactive Animations (Doors / Sofa Explode):** Still functional on explicit click, but jump smoothly to the target assembled/exploded end pose (or fast linear `250ms` transition) without sweeping camera arcs.
