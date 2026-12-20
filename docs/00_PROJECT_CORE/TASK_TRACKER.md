# Master Project Task Tracker
**Document Owner:** Both Agents (Update status at the end of every work block)  
**Status Legend:** `NOT_STARTED` | `READY_TO_START` | `IN_PROGRESS` | `BLOCKED` | `AWAITING_APPROVAL` | `VERIFIED`

---

## Stage 0 — Governance & Lock (COMPLETED)
| Task ID | Title | Owner | Depends On | Status | Verification Artifact |
|---|---|---|---|---|---|
| `T-001` | Review and lock `ADR-001` through `ADR-007` in `DECISIONS.md` | Human Lead | — | `VERIFIED` | `docs/00_PROJECT_CORE/DECISIONS.md` |
| `T-002` | Sync locked settings into `contracts/project-config.json` | Project Architect | `T-001` | `VERIFIED` | `contracts/project-config.json` |

## Stage 1 — Blender MCP Pre-Flight (ACTIVE NEXT STEP)
| Task ID | Title | Owner | Depends On | Status | Verification Artifact |
|---|---|---|---|---|---|
| `T-010` | Run live Blender MCP introspection in Antigravity | Agent 1 | `T-001` | `VERIFIED` | `contracts/mcp-capabilities.json` |
| `T-011` | Populate verified tool signatures & quirks in `BLENDER_MCP_GUIDE.md` | Agent 1 | `T-010` | `VERIFIED` | `docs/04_BLENDER_PRODUCTION/BLENDER_MCP_GUIDE.md` |

## Stage 2 — Modular 3D Production (Agent 1)
| Task ID | Title | Owner | Depends On | Status | Verification Artifact |
|---|---|---|---|---|---|
| `T-020` | Initialize master Blender scene (`COL_01`–`COL_08`, metric scale, units) | Agent 1 | `T-011`, `T-002` | `VERIFIED` | `blender_src/villa_v001_setup.blend` |
| `T-021` | Build & QA `3D_MOD_VillaShell` (3 levels, marble pillars, glazing, cantilevers) | Agent 1 | `T-020` | `VERIFIED` | `blender_src/villa_v002_shell.blend` |
| `T-022` | Build & QA `3D_MOD_PoolAndTerrace` (infinity pool, glossy deck, planters, steps) | Agent 1 | `T-021` | `VERIFIED` | `blender_src/villa_v003_pool.blend` |
| `T-023` | Build & QA `3D_MOD_LivingRoomSet` (decomposed Sofa + TV unit + coffee table) | Agent 1 | `T-021` | `VERIFIED` | `blender_src/villa_v004_living.blend` |
| `T-024` | Build & QA `3D_MOD_DiningAndKitchen` (dining table/chairs, island, cabinetry) | Agent 1 | `T-021` | `VERIFIED` | `blender_src/villa_v005_kitchen.blend` |
| `T-025` | Build & QA `3D_MOD_MasterBedroom` (bed, nightstands, wardrobe, first-floor decor) | Agent 1 | `T-021` | `VERIFIED` | `blender_src/villa_v006_bedroom.blend` |
| `T-026` | Build & QA `3D_MOD_Landscaping` (instanced palms, courtyard tree, shrubs) | Agent 1 | `T-022` | `VERIFIED` | `blender_src/villa_v007_foliage.blend` |
| `T-027` | Build & QA `3D_MOD_OutdoorLounge` (poolside sectional, terrace lounge) | Agent 1 | `T-022`, `T-021` | `VERIFIED` | `blender_src/villa_v008_outdoor.blend` |
| `T-028` | Build & QA `3D_MOD_LightingFixtures` (LED cove meshes, chandelier, sconces, uplights) | Agent 1 | `T-021`, `T-022`, `T-023` | `VERIFIED` | `blender_src/villa_v009_lights.blend` |
| `T-029` | Execute `3D_ASM_MasterVilla` (materials, Cycles UV2 lightmap bake, `CAM_*`, `HOTSPOT_*`, `INT_*`, `ANIM_*`) | Agent 1 | `T-023`..`T-028` | `VERIFIED` | `blender_src/villa_v010_master.blend` |
| `T-030` | Export `v1.0.0`, generate `asset-manifest.json`, `MODEL_REPORT.md` & `previews/*.png` | Agent 1 | `T-029` | `VERIFIED` | `artifacts/blender_exports/v1.0.0/` |
| `T-031` | **Human Gate #1:** Approve `v1.0.0` renders, metrics & activate in `project-config.json` | Human Lead | `T-030` | `VERIFIED` | `contracts/project-config.json` |

## Stage 3 & 4 — Frontend & 3D Web Implementation (Agent 2)
| Task ID | Title | Owner | Depends On | Status | Verification Artifact |
|---|---|---|---|---|---|
| `T-040` | Scaffold TypeScript + Vite + React + R3F frontend & JSON contract validator | Agent 2 | `T-002` | `VERIFIED` | `web/package.json` |
| `T-041` | Run programmatic GLB inspection & compression check on `v1.0.0` | Agent 2 | `T-031`, `T-040` | `VERIFIED` | `artifacts/qa_reports/rc-v1.0.0/glb_inspection_diff.json` |
| `T-042` | Build `UI_CMP_3DViewportCanvas` (renderer, tone mapping, bloom, planar reflections, GPU tiers) | Agent 2 | `T-041` | `VERIFIED` | `web/src/components/ViewportCanvas/` |
| `T-043` | Build `UI_CMP_LoadingScreen` & WebGL static preview fallback | Agent 2 | `T-042` | `READY_TO_START` | `web/src/components/LoadingScreen/` |
| `T-044` | Build Camera Rig, Orbit Clamps & Zone Flight Controller | Agent 2 | `T-042` | `VERIFIED` | `web/src/engine/CameraRig.tsx` |
| `T-045` | Build `UI_CMP_HeroOverlay` & `UI_CMP_NavigationHUD` (Zone switcher, Day/Twilight toggle) | Agent 2 | `T-043`, `T-044` | `VERIFIED` | `web/src/components/NavigationHUD/` |
| `T-046` | Build `UI_CMP_InteractiveFloorPlan` (Ground / First / Terrace synchronized 2D plans) | Agent 2 | `T-045` | `VERIFIED` | `web/src/components/InteractiveFloorPlan/` |
| `T-047` | Build `UI_CMP_HotspotInspector` & Raycasting + NLA Animation Controller | Agent 2 | `T-044` | `NOT_STARTED` | `web/src/components/HotspotInspector/` |
| `T-048` | Build `UI_CMP_ComponentShowcasePanel` (Exploded Sofa & Material Breakdown) | Agent 2 | `T-047` | `NOT_STARTED` | `web/src/components/ComponentShowcase/` |

## Stage 5 — QA, Visual Parity & Release
| Task ID | Title | Owner | Depends On | Status | Verification Artifact |
|---|---|---|---|---|---|
| `T-050` | Execute automated unit, contract & Playwright E2E tests | Agent 2 | `T-045`..`T-048` | `NOT_STARTED` | `artifacts/qa_reports/rc-v1.0.0/QA_SIGNOFF_REPORT.md` |
| `T-051` | Real-browser visual parity audit (Desktop 1440px + Mobile 390px + No-WebGL fallback) | Agent 2 | `T-050` | `NOT_STARTED` | `artifacts/qa_reports/rc-v1.0.0/screenshots/` |
| `T-052` | Accessibility (WCAG AA, keyboard, reduced-motion) & Core Web Vitals / FPS audit | Agent 2 | `T-051` | `NOT_STARTED` | `artifacts/qa_reports/rc-v1.0.0/lighthouse_*.json` |
| `T-053` | **Human Gate #2:** Production deployment approval & release tagging | Human Lead | `T-052` | `NOT_STARTED` | `CHANGELOG.md` |
