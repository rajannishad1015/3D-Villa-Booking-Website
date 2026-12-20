# UI Component Specification: Core 3D Viewport Canvas (`UI_CMP_3DViewportCanvas`)

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_3DViewportCanvas`
- **Status:** `Specified`
- **Owner:** Agent 2 (3D Dependencies: Agent 1 `3D_ASM_MasterVilla`)
- **Upstream References:** `PRD.md` (`FR-001`, `FR-010`, `FR-011`, `FR-012`), `contracts/scene-configuration.json`, `contracts/object-mapping.json`

## 1. Component Purpose
Owns the persistent full-screen Three.js / React Three Fiber `<Canvas>`, WebGL2 renderer calibration, staged `.glb` asset loading, twilight/daylight HDRI environment switching, selective bloom post-processing for recessed LED coves, planar pool/terrace reflections, camera rig, raycasting, and WebGL context-loss fallback.

## 2. Functional Requirements
- **[CMP-F1]:** Mount a WebGL2 renderer configured identically to `contracts/scene-configuration.json -> renderer` (`ACESFilmicToneMapping`, `sRGBColorSpace`, `PCFSoftShadowMap`).
- **[CMP-F2]:** Load the active release from `contracts/project-config.json -> activeAssetVersion`, binding exterior shell immediately and streaming interior chunks asynchronously.
- **[CMP-F3]:** Dynamically apply `HIGH`, `MEDIUM`, or `LOW` GPU tier budgets (pixel ratio, shadow resolution, planar reflection resolution, selective bloom toggle).
- **[CMP-F4]:** Hide invisible `INT_*` raycast proxy meshes (`mesh.visible = false` while keeping raycast enabled via custom hit layer/flag) and resolve all `CAM_*`, `TARGET_*`, `HOTSPOT_*`, and `ANIM_*` bindings into the Zustand spatial store.
- **Out of Scope:** Rendering DOM navigation controls, drawers, or marketing copy (owned by dedicated HUD components).

## 3. Visual Appearance
- **Hierarchy & Surface:** Base layer (`zIndex.canvas3D = 0`), background color `colors.surfaces.canvasBackdrop` (`#0B0E14`) matching twilight horizon before HDRI mounts.
- **Look-Dev Parity:** Twilight default MUST match Agent 1's `previews/CAM_Exterior_Hero.png` exposure, blue-hour sky mood, warm 3000K cove bloom, and pool reflection clarity.

## 4. Layout & Spacing
- **Positioning:** `position: fixed; inset: 0; width: 100vw; height: 100dvh;`.
- **Canvas Relationship:** Full-bleed interactive canvas receiving all unobstructed pointer drag, wheel, pinch, and raycast hover/click events.

## 5. Typography
| Element | Token | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| WebGL Fallback Title | `typography.scale.headingLg` | `2rem / 1.5rem` | 2 |
| WebGL Fallback Caption | `typography.scale.bodyMd` | `0.9375rem / 0.875rem` | 3 |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| Canvas Backdrop | `colors.surfaces.canvasBackdrop` | N/A | Eliminates white flash prior to first WebGL frame. |
| Fallback Overlay Text | `colors.text.primary` over `colors.surfaces.hudGlassElevated` | >= 4.5:1 | Solid dark glass backdrop ensures legibility over preview PNGs. |

## 7. 3D Asset Dependencies
- **Active Release:** `artifacts/blender_exports/vX.Y.Z/` (`asset-manifest.json` + `.glb` chunks).
- **Contracted Nodes:** `GRP_Villa_Root`, `MESH_Pool_WaterPlane`, `MESH_Light_CoveStrips_All`, all `CAM_*`, `TARGET_*`, `HOTSPOT_*`, `INT_*`, `ANIM_*`.
- **Fallback Asset:** `artifacts/blender_exports/vX.Y.Z/previews/CAM_Exterior_Hero.png` + room preview gallery.

## 8. Camera Requirements
- Hosts `CameraRig` consuming active `zoneId` from Zustand store, interpolating smoothly between `CAM_*` and `TARGET_*` nodes, applying `orbitLimits` per zone and `+8°` mobile portrait FOV boost.

## 9. Animation Specifications
- Hosts `THREE.AnimationMixer` controlling `ANIM_GarageDoor_Open`, `ANIM_SlidingGlass_Open`, and `ANIM_Sofa_ExplodeView`.
- Drives subtle water normal-map UV scroll (`0.015 u/s`) on `MAT_Water_InfinityPool` (paused when `prefers-reduced-motion: reduce`).

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| Pointer Drag / Pinch | Open Canvas | Clears idle hint | Damped clamped orbit / zoom within active zone |
| Pointer Hover | `INT_*` Proxy | Sets cursor `pointer`, highlights linked pin | Subtle hover rim / emissive feedback |
| Pointer Click | `INT_*` Proxy | Sets `activeHotspotId` in Zustand | Smoothly focuses detail camera if defined |
| `webglcontextlost` | WebGL Context | Sets `webglStatus = 'CONTEXT_LOST'` | Attempts single restore; swaps to static preview gallery if unrecoverable |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | Full-bleed, `HIGH`/`MEDIUM` tier, `maxPixelRatio <= 2.0`. | Mouse drag orbit, wheel zoom. |
| Tablet (768-1279px) | Full-bleed, portrait FOV compensation (`+4°`). | 1-finger orbit, 2-finger pinch zoom. |
| Mobile (<=767px) | `100dvh`, `MEDIUM`/`LOW` tier, `+8°` portrait FOV boost. | Touch drag disabled when bottom-sheet drawers are open. |

## 12. Loading States
- Emits real byte/chunk progress (`0–100%`) and active loading stage into Zustand store consumed by `UI_CMP_LoadingScreen`.
- Zero CLS (`100dvh` container locked at initial paint).

## 13. Error & Fallback States
- Wrapped inside dedicated React `WebGLErrorBoundary`.
- If WebGL2 is unavailable, software rasterizer detected, or `.glb` fetch fails after 2 retries, renders clean responsive static architectural gallery using Agent 1's `previews/*.png` with retry CTA.

## 14. Accessibility (A11y)
- `<canvas role="img" aria-label="Interactive 3D Twilight Luxury Modern Villa. Use the zone navigation bar or floor plan controls to explore rooms.">`
- Never traps keyboard `Tab` focus inside the canvas element.

## 15. Performance Requirements
- Target **≥ 60 FPS** Desktop (`HIGH`), **≥ 30 FPS** Mobile (`MEDIUM`/`LOW`).
- Zero per-frame object allocations inside `useFrame`.
- Explicit disposal of geometries, materials, textures, planar render targets, and post-processing passes on unmount.
- Pause render loop (`frameloop="demand"` or visibility pause) when browser tab is hidden (`document.hidden`).

## 16. Dependencies
- `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `three`, `zustand`, self-hosted Draco & KTX2 decoders (`/decoders/draco/`, `/decoders/basis/`).

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** Automated GLB contract test confirms 100% of `object-mapping.json` nodes resolve on mount with zero console errors.
- **[AC-2]:** Desktop 1440×900 live render visually matches Agent 1 `CAM_Exterior_Hero.png` within approved look-dev tolerance.
- **[AC-3]:** Disabling WebGL in Playwright cleanly displays fallback gallery with 0 uncaught errors.
- **[AC-4]:** Switching all 7 zones 20× yields zero GPU memory growth in `renderer.info.memory`.
