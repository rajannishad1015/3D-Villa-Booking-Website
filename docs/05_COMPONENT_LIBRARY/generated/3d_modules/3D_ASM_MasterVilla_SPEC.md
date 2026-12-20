# 3D Master Assembly Specification: Master Villa Integration & Export (`3D_ASM_MasterVilla`)

## 0. Metadata
- **Assembly ID:** `3D_ASM_MasterVilla`
- **Owner:** Agent 1
- **Required Child Modules:** `3D_MOD_VillaShell`, `3D_MOD_PoolAndTerrace`, `3D_MOD_Landscaping`, `3D_MOD_LivingRoomSet`, `3D_MOD_DiningAndKitchen`, `3D_MOD_MasterBedroom`, `3D_MOD_OutdoorLounge`, `3D_MOD_LightingFixtures`
- **Target Release Path:** `artifacts/blender_exports/v1.0.0/`

## 1. Master Alignment & Clearance Gate
- Parent `COL_01`–`COL_08` hierarchies cleanly under `GRP_Villa_Root` at `(0, 0, 0)`.
- Inspect every door swing/slide clearance (`ANIM_GarageDoor_Open`, `ANIM_SlidingGlass_Open`), exploded sofa clearance (`ANIM_Sofa_ExplodeView`), floor contact of every furniture piece, and palm placement against glass balconies.

## 2. Material Deduplication & Instancing Audit
- Merge any duplicated materials (e.g., eliminate `MAT_Wood_TeakSlats.001`) so total unique scene materials remain ≤ 18.
- Verify total scene triangles **≤ 200,000** and estimated draw calls **≤ 120**.

## 3. Cycles Lightmap Baking Pass (`UV2`)
- Place temporary twilight Cycles lighting rig in `COL_00_Working_NoExport` (matching `twilight_bluehour_1k.hdr` + warm 2900K interior bounce lights).
- Bake `UV2` lightmaps (2048px atlases, 128–256 samples, OpenImageDenoise) for static architecture and terrace surfaces.
- Verify zero black UV bleed seams along wall corners or ceiling coves.

## 4. Contract Verification Pass (`COL_08_Cameras_Hotspots_Triggers`)
Verify 100% presence and exact spelling of:
- **10 Cameras & 10 Targets:** `CAM_Exterior_Hero`, `CAM_Pool_Deck`, `CAM_Interior_Living`, `CAM_Interior_KitchenDining`, `CAM_Interior_MasterBed`, `CAM_Terrace_Pavilion`, `CAM_Overview_Aerial`, `CAM_Detail_Facade`, `CAM_Detail_Sofa`, `CAM_Detail_Garage` (+ matching `TARGET_*`).
- **6 Hotspots & 6 Raycast Proxies:** `HS_MARBLE_FACADE`, `HS_LIVING_SOFA`, `HS_GARAGE_DOOR`, `HS_SLIDING_GLASS`, `HS_INFINITY_POOL`, `HS_LIGHTING_SYSTEM` (using exact `HOTSPOT_*` and `INT_*` names in `contracts/object-mapping.json`).
- **3 NLA Clips:** `ANIM_GarageDoor_Open`, `ANIM_SlidingGlass_Open`, `ANIM_Sofa_ExplodeView`.

## 5. Release Packaging (`artifacts/blender_exports/v1.0.0/`)
1. Export `.glb` file(s) per locked `ADR-002` delivery mode and `BLENDER_EXPORT_AND_QA.md` flags.
2. Render all 8 reference 16:9 PNGs into `v1.0.0/previews/`.
3. Compute SHA-256 checksums, triangle/VRAM metrics, and write `v1.0.0/asset-manifest.json`.
4. Validate `asset-manifest.json` against `contracts/schemas/asset-manifest.schema.json`.
5. Write `v1.0.0/MODEL_REPORT.md` and submit to **Human Approval Gate #1**.
