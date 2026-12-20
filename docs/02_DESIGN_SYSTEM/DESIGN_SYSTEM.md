# Design System Specification
**Document Owner:** Design Systems Lead  
**Single Source of Truth for Exact Values:** `contracts/design-tokens.json`  
**Consumers:** Agent 2 (UI Implementation) & Agent 1 (Color Harmony Reference)

> **Rule 5 Notice:** Exact hex codes, pixel scales, radii, and z-index numbers live strictly in `contracts/design-tokens.json`. This document defines usage semantics and accessibility rules.

---

## 1. Color System Semantics
- **Six-Color Brand Foundation (from Concept Board):**
  - `brandPalette.warmIvory` — Hairline borders, high-contrast display text, linen accents.
  - `brandPalette.amberWood` — Primary interactive accent, active focus borders, LED glow motif.
  - `brandPalette.deepCharcoal` — Elevated HUD surfaces and architectural dark trim.
  - `brandPalette.warmSlate` — Secondary structural dividers and muted icons.
  - `brandPalette.twilightNavy` — Deep ambient backdrop and sky tinting.
  - `brandPalette.botanicalOlive` — Landscape/garden floor-plan zone indicators.
- **WCAG Contrast Enforcement Over Bright 3D Highlights:**
  - Because warm pool reflections and illuminated marble pillars sit behind floating text, all edge-docked HUD text MUST sit either inside a `surfaces.hudGlassPrimary` container or over a subtle edge scrim (`surfaces.scrimGradientTop` / `surfaces.scrimGradientBottom`) guaranteeing **≥ 4.5:1** contrast for text and **≥ 3:1** for interactive controls.

---

## 2. Typography Rules
- **Display Serif (`typography.fontFamilies.display`):** Used exclusively for the Hero Title, Zone transition headings, and Drawer section titles. Set with generous tracking (`0.04em–0.06em`) for architectural poise.
- **Geometric Sans (`typography.fontFamilies.sans`):** Used for all HUD controls, floor plan labels, body copy, and interactive buttons for crisp legibility at small sizes over glass.
- **Monospace (`typography.fontFamilies.mono`):** Used strictly for technical telemetry, dimension readouts, asset version badges, and component IDs inside the Modular Component Inspector.
- **Font Loading:** Self-host WOFF2 subsets (or load with `font-display: swap`) and record licenses in `THIRD_PARTY_LICENSES.md`.

---

## 3. Spacing, Radii & Elevation
- **4px Base Grid:** Every margin, padding, and gap must be a multiple of `4px` using tokens from `design-tokens.json -> spacing`.
- **Safe Insets:** Maintain `hudSafeInsetDesktop` (32px) on desktop and `hudSafeInsetMobile` (16px) on mobile between screen edges and floating HUD panels.
- **Elevation Hierarchy:** Rely on backdrop blur + hairline ivory border luminance rather than heavy drop shadows against the dark twilight canvas.

---

## 4. Iconography & Imagery Rules
- **Icons:** Single consistent architectural thin-stroke icon library (e.g., `lucide-react` at `1.5px` stroke width) matching the fine gold-line aesthetic of the concept board. Never mix filled and outlined icon families randomly.
- **2D Floor Plan Graphics:** Clean, vector-based SVG floor plans (Ground, First, Terrace) styled in dark charcoal/ivory/gold lines with highlighted interactive room hit-zones rather than blurry raster bitmaps.
- **Preview & Fallback Imagery:** Always sourced directly from Agent 1's versioned `artifacts/blender_exports/vX.Y.Z/previews/` renders.
