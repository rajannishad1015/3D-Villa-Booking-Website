# Blender-to-Web Formal Asset Handoff Contract (`ASSET_CONTRACT.md`)
**Document Owner:** Pipeline Architect  
**Binding On:** Agent 1 (Producer) & Agent 2 (Consumer)  
**Machine-Readable Companions:** `contracts/schemas/asset-manifest.schema.json`, `contracts/object-mapping.json`

---

## 1. Purpose
This contract is the immutable technical interface separating Blender 3D production from Three.js web development. Neither agent may guess or deviate from these specifications without an approved Change Impact Analysis and ADR in `DECISIONS.md`.

---

## 2. Export Format, Packaging & Delivery Mode
- **Mandatory Exchange Format:** **glTF 2.0 Binary (`.glb`)**.
- **Delivery Mode (`ADR-002`):**
  - Locked delivery mode: **`MODULAR_CHUNKED_GLB`** (4 aligned chunks sharing origin `(0, 0, 0)`):
    1. `villa_exterior_shell.glb` (Shell, Pool/Terrace, Landscaping, Lighting/Emissives, Cameras/Hotspots/Proxies)
    2. `villa_interior_ground.glb` (Living Room Set incl. 6-part Sofa, Dining & Kitchen)
    3. `villa_interior_first.glb` (First Floor Master Bedroom Suite)
    4. `villa_interior_terrace.glb` (Terrace Pavilion Lounge)
  - If `SINGLE_UNIFIED_GLB` is locked instead, Agent 1 exports one `model.glb` containing all collections `COL_01`–`COL_08`.
- **Post-Export Optimization Pipeline (`ADR-002`):**
  - Agent 1 exports clean, uncompressed glTF 2.0 `.glb` masters into `artifacts/blender_exports/vX.Y.Z/`.
  - Shared `@gltf-transform` pipeline applies **Draco/Meshopt geometry compression** and **KTX2 (ETC1S / UASTC) texture compression** for web runtime delivery while keeping uncompressed masters cleanly archived for re-optimization.

---

## 3. Strict Naming Grammar (Regex Enforced)
All exported nodes, materials, cameras, and clips MUST use ASCII alphanumeric + underscores only, **zero spaces**, **zero `.001` auto-suffixes**:

| Prefix | Regex | Semantics |
|---|---|---|
| `GRP_` | `^GRP_[A-Za-z0-9_]+$` | Structural hierarchy parent empty (root: `GRP_Villa_Root`). |
| `MESH_` | `^MESH_[A-Za-z0-9_]+$` | Renderable visible geometry. |
| `INT_` | `^INT_[A-Za-z0-9_]+$` | Invisible low-poly raycast hit proxy (`<= 48 tris`). |
| `HOTSPOT_` | `^HOTSPOT_[A-Za-z0-9_]+$` | Empty anchor marking 3D-to-2D UI pin coordinates (`0.15m–0.30m` outward offset). |
| `CAM_` | `^CAM_[A-Za-z0-9_]+$` | Authored camera with vertical FOV, near/far planes. |
| `TARGET_` | `^TARGET_[A-Za-z0-9_]+$` | Paired lookAt empty for every `CAM_*`. |
| `ANIM_` | `^ANIM_[A-Za-z0-9_]+$` | Named NLA animation track (`30 FPS`, Frame 0 = default resting state). |
| `MAT_` | `^MAT_[A-Za-z0-9_]+$` | Principled BSDF material matching `MATERIALS_LIGHTING_PARITY.md`. |

---

## 4. Coordinate System, Units & Orientation
- **Units:** `1.0 = 1.0 Meter` (real-world metric).
- **Axis Conversion:** Blender (`Z-Up`, Front `-Y`) → glTF/WebGL (`+Y Up`, Front `+Z`) using Blender glTF exporter `+Y Up = ON`.
- **Origin Policy:** World `(0, 0, 0)` at center of Ground Pool Deck / Driveway elevation (`Ground FFL = +0.45 m`).
- **Transforms:** Static meshes MUST have `Scale = (1, 1, 1)` and `Rotation = (0, 0, 0)` applied; zero negative scales.

---

## 5. Material & Texture Compatibility Matrix
- **Allowed:** Principled BSDF Metallic-Roughness (`BaseColor` sRGB, `ORM` Linear R=AO/G=Rough/B=Metal, `Normal` OpenGL `+Y` Linear, `Emissive` sRGB, `Alpha` `OPAQUE` | `MASK` | `BLEND`).
- **Prohibited:** Unbaked Blender procedural nodes (`Noise`, `ColorRamp`, `Bump`, `MixRGB`), Cycles-only shader nodes, `BLEND` alpha on foliage cards.
- **UV Channels:** `UV0` (`UVMap`) for tiled PBR maps; `UV1` (`LightmapUV`) strictly non-overlapping for baked Cycles indirect lightmaps.

---

## 6. Immutable Semantic Versioning (`vMAJOR.MINOR.PATCH`)
Every release lives in `artifacts/blender_exports/vMAJOR.MINOR.PATCH/` and is **never modified in place**:
- **MAJOR (`2.0.0`):** Breaking rename/removal of contracted nodes, cameras, animations, or coordinate/scale change.
- **MINOR (`1.1.0`):** Backwards-compatible additions (new room, extra camera, new hotspot, optional vehicle pack).
- **PATCH (`1.0.1`):** Bug fixes, UV/normal repair, lightmap polish, or VRAM reduction with zero contract ID changes.
