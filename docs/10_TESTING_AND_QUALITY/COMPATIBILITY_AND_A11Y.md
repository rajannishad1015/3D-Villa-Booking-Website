# Browser Compatibility, Mobile Matrix & Accessibility Spec
**Document Owner:** Frontend & Accessibility Lead  
**Consumer:** Agent 2

---

## 1. Supported Browser & Device Compatibility Matrix
| Platform | Browsers (Latest 2 Versions) | WebGL2 Requirement | Expected Mode |
|---|---|---|---|
| **macOS / Windows / Linux Desktop** | Chrome, Edge, Safari, Firefox | WebGL2 | Full 3D (`HIGH` / `MEDIUM` tier) |
| **iOS (iPhone 13+ / iPadOS)** | Safari, Chrome (WebKit) | WebGL2 | Full 3D (`MEDIUM` / `LOW` tier, strict VRAM ≤ 90 MB) |
| **Android (Modern Mid-Range+)** | Chrome | WebGL2 | Full 3D (`MEDIUM` / `LOW` tier) |
| **Legacy / Hardware-Blocked / Disabled WebGL** | Any modern browser without WebGL2 | None | Automatic `FALLBACK_STATIC` Architectural Gallery |

---

## 2. Accessibility (WCAG 2.1 Level AA) Non-Negotiable Requirements
1. **Color Contrast Over 3D:** All HUD controls and text MUST achieve **≥ 4.5:1** contrast (text) and **≥ 3:1** (UI boundaries/icons) even when positioned over bright pool or marble highlights, using `hudGlassPrimary`/`hudGlassElevated` and contrast scrims.
2. **100% Keyboard Operability:**
   - Every spatial zone, floor plan tab, room pin, hotspot detail drawer, door toggle, and exploded sofa slider MUST be fully operable using `Tab`, `Shift+Tab`, `Arrow` keys, `Enter`, `Space`, and `Escape`—never requiring mouse raycasting on the `<canvas>`.
   - Visible high-contrast warm-gold focus rings (`2px solid #E2B47A`, `outline-offset: 2px`) on every `:focus-visible` control.
3. **Screen Reader Semantic Mirroring:**
   - `<canvas>` exposes an informative `aria-label` describing the active room/zone.
   - An `aria-live="polite"` status region announces zone changes ("Now viewing Ground Floor Living Room"), lighting preset changes, and door/sofa animation states.
4. **Motion Safety (`prefers-reduced-motion: reduce`):**
   - Disables sweeping camera flights (uses instant cut + gentle fade), disables pin pulse animations, pauses water ripple motion, and keeps exploded sofa toggle instantaneous.
