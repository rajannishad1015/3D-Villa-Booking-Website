# UI Component Specification: Twilight Preloader (`UI_CMP_LoadingScreen`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_LoadingScreen`
- **Status:** `Specified`
- **Owner:** Agent 2
- **Upstream References:** `PRD.md` (`FR-002`), `contracts/design-tokens.json`

## 1. Component Purpose
Provides an unhurried dark-luxury loading veil displaying real asset fetch and GPU preparation progress while hiding unlit geometry, shader compilation hitches, and initial texture uploads.

## 2. Functional Requirements
- **[CMP-F1]:** Read real loading progress (`0–100%`) and stage label (`Initializing 3D Engine` → `Loading Villa Architecture` → `Preparing Twilight Lighting` → `Ready`) from Zustand.
- **[CMP-F2]:** Remain visible until the exterior shell `.glb` is parsed, HDRI loaded, and first frame rendered cleanly.
- **[CMP-F3]:** Fade out smoothly (`320ms`) and unmount from DOM after transition so zero overhead remains.
- **Out of Scope:** Fake timer-driven progress bars that lie about download completion.

## 3. Visual Appearance
- Full-screen backdrop `colors.surfaces.canvasBackdrop` (`#0B0E14`), subtle architectural emblem, serif title (`LUXURY MODERN VILLA`), hairline `1px` gold progress track (`colors.brandPalette.amberWood`), monospace percentage readout.
- Layer: `zIndex.loadingScreen = 90`.

## 4. Layout & Spacing
- Centered vertical stack (`gap: spacing.lg`), max width `420px`, horizontal padding `spacing.xl`.

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Brand Title | `typography.scale.headingLg` | `2rem / 1.5rem` | 1 |
| Stage Status | `typography.scale.labelCaps` | `0.75rem / 0.6875rem` | 1 |
| Percentage | `fontFamilies.mono` | `0.875rem` | 1 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Title & Percent | `colors.text.primary` on `#0B0E14` | >= 14:1 | Solid dark background. |
| Progress Fill | `colors.text.accentGold` | >= 7:1 | High visibility against charcoal track. |

## 7. 3D Asset Dependencies
- Tracks load progress of `villa_exterior_shell.glb` + twilight HDRI (interior chunks stream non-blockingly after dismissal).

## 8. Camera Requirements
- None directly; releases viewport once `CAM_Exterior_Hero` first frame is ready.

## 9. Animation Specifications
- Smooth width/scaleX progress bar animation (`transform: scaleX(...)` GPU-only).
- Respects `prefers-reduced-motion: reduce` (instant fade cut).

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Load Error | Retry Button | Shows error state + Retry / Static View buttons | Re-triggers asset fetch or switches to Static Fallback |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop / Tablet / Mobile | Fluid centered stack (`90vw`, max `420px`). | Captures pointer events while visible to prevent premature blind orbit drags. |

## 12. Loading States
- This component IS the primary loading state; renders synchronously from initial HTML/CSS with zero layout shift (CLS = 0).

## 13. Error & Fallback States
- If exterior shell fails after retries, transitions inline into an error recovery view offering **"Retry 3D Load"** and **"View Static Architectural Gallery"**.

## 14. Accessibility (A11y)
- `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-live="polite"` announcing completion.

## 15. Performance Requirements
- Pure CSS/SVG, zero heavy images or JS animation loops; unmounts cleanly after fade-out.

## 16. Dependencies
- Zustand loading state slice, `contracts/design-tokens.json`.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** Throttled Fast-3G browser test shows monotonic real progress without jumping backward.
- **[AC-2]:** Zero white flash or half-textured villa frame visible prior to fade-out.
- **[AC-3]:** Simulated `.glb` 404 displays working Retry and Static Fallback buttons.
