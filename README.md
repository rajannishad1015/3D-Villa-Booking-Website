<div align="center">

# Luxury Modern Villa — 3D Interactive Booking Experience

**A real-time, twilight-to-daylight 3D architectural showcase & private villa booking web app built with Blender, Three.js, React Three Fiber, and strict TypeScript.**

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8_Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.175-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Blender](https://img.shields.io/badge/Blender-5.3.1-F5792A?style=for-the-badge&logo=blender&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<br />

<img src="docs/media/demo.gif" alt="Luxury Modern Villa 3D Interactive Demo" width="100%" />

<p><em>Hybrid Cinema-to-3D experience: instant photoreal Twilight &amp; Daylight Cinema Hero with smooth mouse parallax that crossfades seamlessly into the real interactive Blender 3D villa walkthrough, 7 room tours, exploded sofa breakdown, 3-level floor plans, and booking drawer.</em></p>

</div>

---

## Highlights

- **Hybrid Photoreal Cinema Hero → Live 3D** — Lands instantly on a pixel-matched **Golden-Hour Twilight / Daylight** photoreal hero (`villa_hero_twilight.jpg` / `villa_hero_daylight.jpg`, zero vehicles) with subtle mouse parallax and smooth **Day ↔ Night** crossfade. Clicking **Explore in 3D** or any room pill dissolves seamlessly into the real-time interactive Blender `.glb` villa.
- **Real Blender-Authored Architecture (`v1.1.1`)** — Custom three-level contemporary villa with veined marble piers, warm recessed 3000K LED coves, floor-to-ceiling glazing, reflective infinity pool, tropical palms (`MASK` alpha cutouts), cypress colonnade, aligned L-shaped dark pebble walkway with marble curbs, bollards & garden shrubs, and a sweeping 3-tier coastal/alpine mountain backdrop.
- **Modular Chunked `.glb` Delivery** — Streams the exterior shell first, then lazily loads environment backdrop and interior floor chunks (`Ground`, `First`, `Terrace`) for fast initial paint.
- **7 Curated 3D Camera Zones** — Smooth damped camera flights with per-zone orbit clamps and keyboard navigation (`←` / `→` / `Escape`):
  `Exterior` · `Pool` · `Living` · `Kitchen` · `Bedroom` · `Terrace` · `Aerial`
- **Instant Day / Night Lighting Toggle** — Switches seamlessly between golden-blue **Twilight** (selective bloom on warm LEDs) and crisp **Daylight** via URL-synced preset state (`?lighting=daylight|twilight`).
- **Interactive Blender NLA Animations** — Open/close the **Garage Door** (`ANIM_GarageDoor_Open`), slide open the **Sliding Glass Doors** (`ANIM_SlidingGlass_Open`), and scrub the **6-part Exploded Sofa Breakdown** (`ANIM_Sofa_ExplodeView`, `0%–100%`).
- **3-Level Interactive Floor Plan** — Crisp inline SVG plans for **Ground**, **First**, and **Terrace** floors with bi-directional sync to the active 3D camera.
- **Private Villa Booking Drawer** — Date pickers, night calculation, 1–8 guest stepper, quick 3D room preview chips, optional stay requests, and validated local reservation preview (generates a `VLA-XXXXXX` reference saved to `localStorage`).
- **Contract-Driven Architecture & Graceful Fallback** — Design tokens, camera targets, object IDs, and scene settings live in JSON-schema-validated `contracts/*.json`. Includes GPU tier detection, WebGL error boundary, and a static fallback gallery of Blender Cycles renders.

---

## Visual Showcase

| Twilight Exterior Hero | Daylight Exterior Hero |
| :---: | :---: |
| <img src="docs/media/hero-night.png" alt="Twilight Exterior Hero" width="100%" /> | <img src="docs/media/hero-day.png" alt="Daylight Exterior Hero" width="100%" /> |
| **Living Room Interior** | **Aerial Overview (Fixed Walkway &amp; Mountains)** |
| <img src="docs/media/living-room.png" alt="Living Room Interior" width="100%" /> | <img src="docs/media/aerial-view.png" alt="Aerial Overview" width="100%" /> |
| **Exploded Sofa Breakdown (`100%`)** | **3-Level Interactive Floor Plan** |
| <img src="docs/media/sofa-exploded.png" alt="Exploded Sofa Breakdown" width="100%" /> | <img src="docs/media/floor-plan.png" alt="Interactive Floor Plan" width="100%" /> |

<div align="center">
  <img src="docs/media/booking-drawer.png" alt="Private Villa Booking Drawer" width="80%" />
  <p><em>Private stay inquiry drawer with live night calculation, space previews, and local preview confirmation.</em></p>
</div>

---

## 3D Asset Metrics (`v1.1.1`)

Verified from [`artifacts/blender_exports/v1.1.1/MODEL_REPORT.md`](artifacts/blender_exports/v1.1.1/MODEL_REPORT.md):

| Metric | Value | Budget |
| :--- | :--- | :--- |
| **Total Triangles** | `100,694` | `≤ 200,000` (`50.3%`) |
| **Unique Materials** | `17` | `≤ 18` |
| **Total `.glb` Size** | `12.31 MB` (5 chunks) | Modular streaming |
| **Estimated VRAM** | `78.28 MB` | `≤ 180 MB` |
| **Contracted Nodes** | `234` nodes · `10` cameras · `3` NLA clips · `6` sofa parts | `13/13` SHA-256 verified |

| Chunk | Role | Size |
| :--- | :--- | ---: |
| `villa_exterior_shell.glb` | Core villa architecture, marble pier, glazing, garage & sliding doors | `3.04 MB` |
| `villa_environment_backdrop.glb` | L-shaped pebble walkway, curbs, bollards, shrubs, terrain & 3-tier mountains | `5.16 MB` |
| `villa_interior_ground.glb` | Living room (6-part exploded sofa), kitchen & dining set | `1.67 MB` |
| `villa_interior_first.glb` | Master bedroom suite & balcony furnishings | `1.23 MB` |
| `villa_interior_terrace.glb` | Rooftop terrace pavilion & lounge furniture | `1.21 MB` |

---

## Tech Stack

- **3D Pipeline:** Blender `5.3.1` (glTF `+Y Up` modular export, baked PBR maps, `MASK` foliage alpha, Cycles preview renders)
- **Frontend:** React `19` · TypeScript `5.8` (strict mode) · Vite `6` · Tailwind CSS `v4` · Zustand `5` · Lucide Icons
- **Real-Time WebGL:** Three.js `0.175` · `@react-three/fiber` `9` · `@react-three/drei` `10` · `@react-three/postprocessing` `3` (Selective Bloom + ACES Filmic tone mapping)
- **Validation & Testing:** AJV JSON Schema validation · SHA-256 GLB contract verification · ESLint `9` · Vitest `3`

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20`
- **pnpm** `>= 9` (or `npm`)

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/rajannishad1015/3D-Villa-Booking-Website.git
cd 3D-Villa-Booking-Website/web

# 2. Install dependencies
pnpm install

# 3. Sync active Blender release (v1.1.1 GLBs, decoders, contracts & CSS tokens)
pnpm run sync:assets

# 4. Start the development server
pnpm run dev
```

Open `http://localhost:5173`.
*(On headless/software WebGL environments, append `?allowSoftware=1`.)*

### Production Build & Verification

```bash
cd web
pnpm run validate:contracts   # JSON Schema checks for all contracts/*.json
pnpm run validate:glb         # SHA-256 & node/camera/animation checks on v1.1.1 GLBs
pnpm run typecheck            # tsc --noEmit (strict TS)
pnpm run lint                 # ESLint (0 warnings)
pnpm run test:unit            # Vitest unit tests
pnpm run build                # Sync assets + production Vite build
pnpm run preview              # Preview built bundle locally
```

---

## Project Structure

```text
3D-Villa-Booking-Website/
├── artifacts/
│   └── blender_exports/v1.1.1/   # Active immutable GLB release, manifest, report & Cycles previews
├── blender_src/                  # Blender checkpoints (latest: villa_v012_mountains.blend) & PBR textures
├── contracts/                    # SSOT JSON contracts & schemas (tokens, cameras, mapping, config)
├── docs/
│   ├── media/                    # Demo GIF & README showcase screenshots
│   ├── 00_PROJECT_CORE/          # PRD, ADRs, master plan & task tracker
│   ├── 04_BLENDER_PRODUCTION/    # Modeling, lighting parity, MCP & export guides
│   ├── 05_COMPONENT_LIBRARY/     # 3D module & UI component specs
│   └── 06_ASSET_HANDOFF/         # Asset contract & handoff validation docs
├── scripts/                      # Blender Python build, mountain polish & export scripts
└── web/                          # React 19 + R3F + TypeScript web application
    ├── scripts/                  # sync-assets, generate-tokens, validate-contracts, validate-glb
    └── src/
        ├── components/           # CinemaHero, HeroOverlay, NavigationHUD, InteractiveFloorPlan, BookingDrawer, ViewportCanvas
        ├── engine/               # SceneLoader, CameraRig, LightingRig, PoolReflector, PostProcessingRig, InteractionManager
        ├── store/                # Zustand state store
        └── styles/               # Generated design token CSS variables
```

---

## Keyboard & Query Shortcuts

| Input | Action |
| :--- | :--- |
| **Drag / Scroll** | Orbit & zoom within clamped zone bounds |
| **`←` / `→`** | Step through previous / next villa zone |
| **`Escape`** | Close Floor Plan, Controls, or Booking Drawer |
| **`?lighting=daylight\|twilight`** | Start directly in Day or Night mode |
| **`?zone=ZONE_LIVING_ROOM`** | Jump directly to a contracted zone |
| **`?allowSoftware=1`** | Allow software WebGL renderers (SwiftShader) |

---

## Notes & Scope

- **Static Frontend Demo:** Per `ADR-006`, `backendEnabled: false` — the **Book Private Stay** drawer runs in transparent local preview mode (stores inquiry drafts in `localStorage` with a generated `VLA-XXXXXX` reference ID; no real payment gateway, server, or invented pricing).
- **Zero-Unverified Assets:** Self-hosted Draco & Basis decoders are synced automatically from `three` during `pnpm run sync:assets`. Cinema Hero concept renders (`web/public/hero/`) are logged transparently in [`docs/11_DEPLOYMENT_AND_MAINTENANCE/THIRD_PARTY_LICENSES.md`](docs/11_DEPLOYMENT_AND_MAINTENANCE/THIRD_PARTY_LICENSES.md).

---

<div align="center">
  <p>Built by <a href="https://github.com/rajannishad1015">Rajan Nishad</a></p>
</div>
