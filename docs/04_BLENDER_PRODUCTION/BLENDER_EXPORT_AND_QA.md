# Blender Export Pipeline & Pre-Handoff QA Checklist
**Document Owner:** Blender Pipeline Architect  
**Consumer:** Agent 1  
**Downstream Gate:** Human Approval Gate #1 (`docs/03_AI_ORCHESTRATION/AGENT_HANDOFF_AND_APPROVAL.md`)

---

## 1. Pre-Export Hygiene Script Checklist (Run Inside Blender Before Export)
1. **Outliner Audit:** Confirm `COL_00_Working_NoExport` is disabled/excluded from export; verify all visible objects live in `COL_01`–`COL_08` under `GRP_Villa_Root`.
2. **Naming Regex Audit:** Verify zero objects/materials end with `.001`, `.002`, etc., and 100% conform to `ASSET_CONTRACT.md` prefixes.
3. **Transform & Normal Audit:** Verify `scale == (1, 1, 1)` on all static meshes, zero inverted normals, zero unapplied modifiers, zero zero-area faces.
4. **Shader Compatibility Audit:** Verify 100% of materials use Principled BSDF image/constant inputs with zero unbaked procedural nodes.
5. **Orphan Purge:** Run `bpy.ops.outliner.orphans_purge(do_recursive=True)` to remove deleted meshes/textures.

---

## 2. Canonical glTF 2.0 Export Settings (Blender Exporter)
- **Format:** `glTF Binary (.glb)`
- **Include:** Selected Objects / Active Collections (excluding `COL_00`), **Custom Properties = OFF**, **Cameras = ON**, **Punctual Lights = OFF** (lighting handled via HDRI + baked lightmaps + emissives).
- **Transform:** **`+Y Up` = ON** (mandatory).
- **Data → Mesh:** Apply Modifiers = ON, UVs = ON (both `UVMap` and `LightmapUV`), Normals = ON, Tangents = OFF (or ON only if normal map requires MikkTSpace), Vertex Colors = OFF (unless explicitly used).
- **Data → Material:** Export Materials = `Export`, Images = `Automatic` (PNG/JPEG clean master; KTX2 transcoding applied in post-export pipeline per `ADR-002`).
- **Animation:** Export Animations = ON, Group by NLA Track = ON, Always Sample Animations = ON, Optimize Animation Size = ON.
- **Chunking (`ADR-002`):** If `MODULAR_CHUNKED_GLB` is locked, export 4 aligned chunks sharing world origin `(0, 0, 0)`:
  1. `villa_exterior_shell.glb` (`COL_01`, `COL_05`, `COL_06`, `COL_07`, `COL_08`)
  2. `villa_interior_ground.glb` (`COL_02`)
  3. `villa_interior_first.glb` (`COL_03`)
  4. `villa_interior_terrace.glb` (`COL_04`)

---

## 3. Mandatory Reference Preview Renders (`previews/*.png`)
Render clean `1920×1080` PNG reference shots (Cycles 128+ samples denoised, twilight preset) from all 7 primary zones (`CAM_Exterior_Hero`, `CAM_Pool_Deck`, `CAM_Interior_Living`, `CAM_Interior_KitchenDining`, `CAM_Interior_MasterBed`, `CAM_Terrace_Pavilion`, `CAM_Overview_Aerial`) plus `CAM_Detail_Sofa` (exploded frame 66).
- Visually inspect every PNG for floating furniture, light leaks, stretched marble UVs, clipped palms, or dark interior shadows before publishing.

---

## 4. Mandatory `MODEL_REPORT.md` Structure (Inside Each `vX.Y.Z/` Release)
Every release folder MUST include `MODEL_REPORT.md` containing:
1. Release Version, Date, Blender Version, Delivery Mode.
2. Exact Measured Metrics Table (Triangles per module, total meshes, draw call estimate, texture list & resolution, estimated uncompressed VRAM MB, file sizes & SHA-256).
3. Lightmap Baking Summary (UV2 resolution, sample count, exposure).
4. Contract Verification Checklist (100% of `CAM_*`, `TARGET_*`, `HOTSPOT_*`, `INT_*`, `ANIM_*` confirmed present).
5. Known Limitations & Notes for Agent 2 (e.g., recommended bloom luminance threshold or water ripple scroll speed).
