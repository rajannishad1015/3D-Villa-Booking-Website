# 3D Module Specification: [Module Name]

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_<Name>` (Must match `contracts/component-registry.json`)
- **Owner:** Agent 1 (Blender 3D Production)
- **Blender Collection:** `COL_XX_<Name>`
- **Parent Root Node:** `GRP_<Domain>_<Name>`
- **Depends On:** `[List of upstream 3D_MOD_* IDs]`
- **Triangle Budget:** `<= X,XXX tris` | **Draw Call Target:** `<= X`

## 1. Architectural / Functional Purpose
[Role of this module inside the Luxury Modern Villa and its visual prominence from primary cameras.]

## 2. Metric Dimensions & Spatial Anchor
- **Bounding Box (Meters):** `Width (X) × Depth (Y) × Height (Z)`
- **World Placement / Anchor Coordinates:** [Exact coordinate anchor relative to `GRP_Villa_Root`]
- **Pivot & Origin Policy:** [Ground-center / mechanical hinge / corner datum]

## 3. Subcomponent Decomposition Table
| Node Name (`MESH_*` / `GRP_*`) | Role & Silhouette Detail | Material ID (`MAT_*`) | Instanced? | Interactive / Animated? |
|---|---|---|---|---|
| `MESH_...` | ... | `MAT_...` | Yes / No | None / `ANIM_*` / `INT_*` |

## 4. Topology, Bevel & UV Rules
- **Mesh Cleanliness:** [Quad priority, bevel widths, occluded face culling]
- **UV1 (`UVMap`):** [Target texel density & tiling rules]
- **UV2 (`LightmapUV`):** [Required for Cycles lightmap bake? Yes/No]

## 5. Materials & Textures Required
- [Exact `MAT_*` IDs from `MATERIALS_LIGHTING_PARITY.md` + baking requirements]

## 6. Interactive Proxies, Hotspots & Animations
- **Hotspot Empty (`HOTSPOT_*`):** [Exact position & outward normal offset]
- **Raycast Proxy (`INT_*`):** [Simplified low-poly proxy geometry rule]
- **NLA Animation (`ANIM_*`):** [Reference to `CAMERA_AND_ANIMATION_PIPELINE.md` or "None"]

## 7. Checkpoint & Module QA Acceptance Criteria
- [ ] Saved clean `.blend` checkpoint `blender_src/villa_vNNN_<name>.blend`.
- [ ] Zero `.001` naming suffixes; transforms applied (`Scale = 1,1,1`).
- [ ] Measured triangles and draw calls within budget.
- [ ] Zero clipping/floating against dependent `3D_MOD_*` modules.
