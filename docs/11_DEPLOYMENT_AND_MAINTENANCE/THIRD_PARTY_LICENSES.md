# Third-Party Licenses & Asset Provenance Ledger
**Document Owner:** Both Agents (Update immediately whenever adding any external asset, font, HDRI, texture, or library)  
**Enforcement:** Global Rule 2 — Zero unverified or unlicensed assets permitted.

---

## 1. 3D Textures, HDRIs & Audio Assets (Agent 1 & Agent 2)
| Asset File / Name | Type | Source / Author | License (e.g., CC0, MIT) | Attribution Required? | Verified Date |
|---|---|---|---|---|---|
| `twilight_bluehour_1k.hdr` | HDRI Environment | *[Populate verified CC0 source before use]* | *[TBD — CC0 Required]* | No / Yes | *[Pending]* |
| `clear_coastal_day_1k.hdr` | HDRI Environment | *[Populate verified CC0 source before use]* | *[TBD — CC0 Required]* | No / Yes | *[Pending]* |
| *PBR Texture Sets (Marble, Wood, Linen, Foliage)* | PBR Maps | Authored procedurally in Blender / Python (`scripts/`) | Project Original | No | 2026-12-20 |
| `web/public/hero/villa_hero_twilight.jpg` | Cinema Hero Backdrop (Twilight) | AI-generated architectural concept render (Nano Banana / `image-generator`, seeded from project layout, no vehicles/logos) | Generated Project Asset | No | 2026-12-21 |
| `web/public/hero/villa_hero_daylight.jpg` | Cinema Hero Backdrop (Daylight) | AI-generated exact-angle daylight match (Nano Banana / `image-generator`, matched to Twilight hero) | Generated Project Asset | No | 2026-12-21 |

---

## 2. Fonts & Iconography (Agent 2)
| Asset | Source | License | Commercial Use Verified? |
|---|---|---|---|
| `Cormorant Garamond` (Display Serif) | Google Fonts / Fontsource | SIL Open Font License 1.1 | Yes |
| `Plus Jakarta Sans` (UI Sans) | Google Fonts / Fontsource | SIL Open Font License 1.1 | Yes |
| `JetBrains Mono` (Tech Mono) | JetBrains / Fontsource | SIL Open Font License 1.1 | Yes |
| `lucide-react` (Icons) | Lucide Contributors | ISC License | Yes |

---

## 3. Core Open-Source Software Packages (Agent 2 — Update from `package.json` on Scaffold)
| Package | Purpose | License |
|---|---|---|
| `react` / `react-dom` | UI Framework | MIT |
| `three` | WebGL 3D Rendering Engine | MIT |
| `@react-three/fiber` / `drei` / `postprocessing` | Declarative Three.js & Post-Processing | MIT |
| `zustand` | Spatial State Management | MIT |
| `tailwindcss` | Utility Styling | MIT |
| `@gltf-transform/*` | GLB Validation & Compression Pipeline | MIT |
| `draco3d` / `basis_universal` (KTX2) | Geometry & GPU Texture Decoders | Apache-2.0 |
