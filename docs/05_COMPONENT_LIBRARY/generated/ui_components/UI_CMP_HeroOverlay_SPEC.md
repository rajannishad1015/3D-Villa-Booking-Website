# UI Component Specification: Opening Hero Overlay (`UI_CMP_HeroOverlay`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_HeroOverlay`
- **Status:** `Specified`
- **Owner:** Agent 2
- **Upstream References:** `PRD.md` (`FR-003`), `CONTENT_STRATEGY.md`, `contracts/design-tokens.json`

## 1. Component Purpose
Creates an unforgettable architectural opening moment over the live twilight 3D villa (`CAM_Exterior_Hero`), pairing editorial serif typography with a single clear entry trigger that transitions smoothly into full interactive exploration.

## 2. Functional Requirements
- **[CMP-F1]:** Display approved hero copy (`COPY_HERO_TITLE`, `COPY_HERO_SUBTITLE`, `COPY_HERO_TAGLINE`, `COPY_HERO_CTA`) over subtle top/bottom edge scrims leaving the illuminated marble pier, cantilevered balcony, and infinity pool reflections unobstructed.
- **[CMP-F2]:** Dismiss smoothly when user clicks `Enter 3D Experience`, presses `Enter`/`Space`, or initiates a deliberate drag/wheel gesture.
- **[CMP-F3]:** Keep HUD chrome hidden until hero overlay is dismissed so the first impression feels cinematic and uncluttered.
- **Out of Scope:** Marketing paragraphs, forms, or multi-button menus.

## 3. Visual Appearance
- Top and bottom soft contrast scrims (`surfaces.scrimGradientTop`, `surfaces.scrimGradientBottom`).
- Gold hairline architectural CTA button (`hudGlassPrimary` + `hudBorderActive` hover glow).
- Layer: `zIndex.heroOverlay = 60`.

## 4. Layout & Spacing
- Bottom-left architectural editorial lockup on desktop (`inset: hudSafeInsetDesktop`), centered bottom lockup on mobile (`hudSafeInsetMobile`) keeping upper 65% of the twilight villa completely visible.

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| Title | `typography.scale.displayHero` | `3.5rem / 2.125rem` | 2 |
| Subtitle | `typography.scale.headingMd` | `1.25rem / 1.125rem` | 1 |
| Tagline | `typography.scale.labelCaps` | `0.75rem / 0.6875rem` | 1 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Hero Title | `colors.text.primary` | >= 4.5:1 | Backed by bottom scrim gradient over glossy terrace reflections. |
| Tagline | `colors.text.accentGold` | >= 4.5:1 | Uppercase spaced caps over dark twilight sky scrim. |

## 7. 3D Asset Dependencies
- Live `CAM_Exterior_Hero` frame from active `.glb` release.

## 8. Camera Requirements
- Locks orbit drag gently while Hero Veil is active (optional ultra-subtle parallax micro-drift on desktop mouse move, disabled on `prefers-reduced-motion`). Unlock full zone orbit on dismissal.

## 9. Animation Specifications
- Staggered `320ms` entrance fade-up after `UI_CMP_LoadingScreen` dismisses; `320ms` opacity fade-out on click. Instant cut when `prefers-reduced-motion: reduce`.

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Click / `Enter` | Primary CTA | `hasEnteredExperience = true`; reveals `UI_CMP_NavigationHUD` | Enables clamped orbit controls & subtle settle tween |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | Bottom-left lockup + top-right tagline (`Explore · Interact · Experience`). | CTA clickable anywhere in card. |
| Tablet / Mobile | Bottom-centered compact lockup; full-width 48px-tall touch CTA. | Single tap enters experience. |

## 12. Loading States
- Remains unmounted/invisible until `UI_CMP_LoadingScreen` completes.

## 13. Error & Fallback States
- If WebGL falls back to static mode, Hero Overlay adapts copy to `Explore Architectural Views` and scrolls smoothly to static render gallery.

## 14. Accessibility (A11y)
- `<header>` landmark, `<h1>` for `LUXURY MODERN VILLA`, auto-focuses CTA politely or sits first in natural tab order.

## 15. Performance Requirements
- CSS transform/opacity transitions only; unmounts completely after exit animation.

## 16. Dependencies
- Zustand `experienceState` slice, `CONTENT_STRATEGY.md` approved copy constants.

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** Villa facade, marble pier, and pool reflections remain clearly visible behind typography at 1440×900 and 390×844.
- **[AC-2]:** WCAG AA contrast passes over bright pool highlights.
- **[AC-3]:** Pressing `Enter` or clicking CTA dismisses overlay cleanly and reveals Navigation HUD.
