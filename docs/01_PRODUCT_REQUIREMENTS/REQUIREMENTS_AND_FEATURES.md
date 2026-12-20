# Functional & Non-Functional Requirements and Feature Matrix
**Document Owner:** Product / Lead Architect  
**Upstream Dependency:** `docs/00_PROJECT_CORE/PRD.md`

---

## 1. Functional Requirements (`FR`)

| ID | Category | Requirement Description | Priority | Acceptance Criteria |
|---|---|---|---|---|
| `FR-001` | 3D Core | Render the authentic Agent 1 Luxury Modern Villa `.glb` asset(s) inside a full-viewport WebGL2 canvas with twilight blue-hour lighting, warm LED cove bloom, and reflective pool/terrace surfaces. | P0 | Loaded scene matches Agent 1 `CAM_Exterior_Hero.png` silhouette, materials, and lighting mood with 0 console/WebGL errors. |
| `FR-002` | Loading UX | Display a dark-luxury preloader showing actual asset fetch progress percentage and current stage while blocking broken half-loaded frames. | P0 | Progress monotonically reaches 100%; hero transition triggers only after initial exterior shell is GPU-ready. |
| `FR-003` | Hero Entry | Present an opening architectural overlay ("Luxury Modern Villa — 3D Interactive Web Experience") with an "Explore Experience" action that dismisses the hero veil into interactive mode. | P0 | Single click/tap or `Enter` key transitions cleanly into `ZONE_EXTERIOR_HERO` interactive HUD. |
| `FR-004` | Guided Tour | Allow users to switch smoothly between all 7 defined spatial zones (Exterior Hero, Pool Deck, Living Room, Kitchen & Dining, Master Suite, Terrace Lounge, Architectural Overview). | P0 | Camera smoothly interpolates to exact Blender `CAM_*` and `TARGET_*` coordinates without clipping through walls or floors. |
| `FR-005` | Orbit Controls | Provide damped local orbit and zoom within each zone strictly clamped by `object-mapping.json` polar, azimuth, and distance bounds. | P0 | Camera never passes below the ground plane (`Y < 0.3m`) or outside approved room bounds. |
| `FR-006` | Floor Plans | Provide an interactive 2D Multi-Level Floor Plan panel switching between **Ground Floor**, **First Floor**, and **Terrace Floor**, showing active camera position and allowing click-to-teleport to rooms. | P0 | Selecting any room marker triggers the matching `ZONE_*` camera flight and highlights the active floor/room state. |
| `FR-007` | Spatial Hotspots | Project clickable 3D pins anchored to Blender `HOTSPOT_*` empties (Marble Facade, Living Sofa, Garage Door, Sliding Glass, Infinity Pool, Chandelier) opening an Architectural Detail Drawer. | P1 | Pin screen coordinates track 3D anchors accurately during camera orbit; clicking opens drawer with verified material/design specs. |
| `FR-008` | Modular Component Inspector | Support inspecting the Living Room Sofa as a decomposed modular assembly (`ANIM_Sofa_ExplodeView`), displaying labeled subcomponents (Frame, Legs, Back Cushions, Seat Cushions, Left/Right Armrests) and material swatches. | P1 | Toggling "Exploded View" plays `ANIM_Sofa_ExplodeView` smoothly and lists all 6 verified subcomponent meshes. |
| `FR-009` | Architectural Animations | Allow interactive toggling of the wood-slat Garage Door (`ANIM_GarageDoor_Open`) and Living Room Sliding Glass Door (`ANIM_SlidingGlass_Open`). | P1 | Clicking the hotspot or drawer button smoothly animates open/close without geometry interpenetration. |
| `FR-010` | Lighting Mode Toggle | Provide a Twilight (default) vs. Coastal Daylight environment toggle adjusting HDRI, directional key light, exposure, and LED cove emissive intensity. | P1 | Switching preset updates lighting smoothly in < 500ms with no shader recompilation freeze. |
| `FR-011` | Quality Settings | Allow users to view or override automatic GPU quality tier (`HIGH`, `MEDIUM`, `LOW`) inside HUD controls. | P1 | Changing tier immediately adjusts pixel ratio, shadows, reflections, and post-processing without page reload. |
| `FR-012` | WebGL Fallback | Automatically render a responsive static showcase experience using Agent 1's high-resolution preview renders if WebGL2 is unavailable or context is permanently lost. | P0 | Blocking WebGL in Playwright displays fallback imagery + full architectural room summaries with 0 uncaught exceptions. |

---

## 2. Non-Functional Requirements (`NFR`)

| ID | Category | Measurable Target | Verification Method |
|---|---|---|---|
| `NFR-001` | Frame Rate (Desktop) | Sustained ≥ 60 FPS at 1440×900 on `HIGH` tier GPU during idle orbit and camera transitions. | Playwright / Chrome Performance trace. |
| `NFR-002` | Frame Rate (Mobile) | Sustained ≥ 30 FPS (target 45–60 FPS) on mid-range mobile (`MEDIUM`/`LOW` tier). | Mobile emulation / real device profile. |
| `NFR-003` | Payload Budget | Initial Exterior Shell compressed payload ≤ 8 MB; total all-floor compressed assets ≤ 22 MB. | Network waterfall & `asset-manifest.json`. |
| `NFR-004` | GPU VRAM Cap | Total estimated WebGL texture + buffer VRAM ≤ 180 MB (Desktop) / ≤ 90 MB (Mobile). | `renderer.info` + manifest VRAM calculator. |
| `NFR-005` | Core Web Vitals | LCP ≤ 2.5s (Hero shell or preloader visual), CLS = 0.00, INP ≤ 200ms. | Lighthouse CI report. |
| `NFR-006` | Accessibility | WCAG 2.1 AA contrast (≥ 4.5:1 text, ≥ 3:1 UI controls) over bright 3D reflections; 100% keyboard operability for zones & hotspots. | Axe audit + keyboard walkthrough. |
| `NFR-007` | Reduced Motion | Respect `prefers-reduced-motion: reduce` by replacing long camera flights with instant/cross-fade cuts and halting ambient animations. | Browser media feature emulation test. |
| `NFR-008` | Memory Stability | Repeatedly switching zones 20× and toggling drawers causes < 5% heap growth and zero leaked GPU geometries/textures. | `renderer.info.memory` soak test. |
| `NFR-009` | Security & Provenance | Strict Content Security Policy (CSP), zero inline eval scripts, 100% external assets/packages logged in `THIRD_PARTY_LICENSES.md`. | Build & header check. |
| `NFR-010` | Contract Integrity | 100% of `object-mapping.json` identifiers resolve cleanly against the active `.glb` release before build passes. | Automated CI contract test. |
