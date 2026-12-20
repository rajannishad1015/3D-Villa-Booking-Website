# 3D Module Specification: Infinity Pool, Reflective Deck & Driveway (`3D_MOD_PoolAndTerrace`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_PoolAndTerrace`
- **Owner:** Agent 1
- **Blender Collection:** `COL_05_Exterior_Hardscape_Pool`
- **Parent Root Node:** `GRP_Ext_PoolAndTerrace`
- **Depends On:** `["3D_MOD_VillaShell"]`
- **Triangle Budget:** `<= 18,000 tris` | **Draw Call Target:** `<= 10`

## 1. Architectural Purpose
Delivers the glossy stone forecourt, illuminated floating marble entry steps, perimeter planter islands, and the mirror-like L-shaped infinity pool that anchors the foreground reflections in `CAM_Exterior_Hero` and `CAM_Pool_Deck`.

## 2. Metric Dimensions & Spatial Anchor
- **Site Hardscape Envelope:** `34.0 m (X) × 28.0 m (Y)` datum at `Z = 0.00 m`.
- **Infinity Pool Basin:** Left-front forecourt (`X = -13.5` to `+1.5`, `Y = -12.0` to `-4.5`), water plane at `Z = -0.05 m`, deep blue-slate tiled basin floor at `Z = -1.45 m`.
- **Entry Steps:** 3 stepped wide marble treads (`0.15 m` riser × `0.45 m` deep) with recessed underside LED cove channels leading from `Z = 0.00 m` to Ground FFL `+0.45 m`.

## 3. Subcomponent Decomposition Table
| Node Name | Role & Detail | Material ID | Instanced? | Interactive? |
|---|---|---|---|---|
| `MESH_Ext_TerraceDeckGloss` | Large-format veined glossy stone paving tiles with subtle bevel grooves around pool & carport | `MAT_Marble_TerraceGloss` | No | No |
| `MESH_Ext_PoolBasin` | Submerged dark-tile pool walls, floor, infinity weir overflow lip | `MAT_Marble_TerraceGloss` (dark slate variant) | No | No |
| `MESH_Pool_WaterPlane` | Single clean planar quad mesh at `Z = -0.05 m` for Three.js planar reflection & ripple shader | `MAT_Water_InfinityPool` | No | `HOTSPOT_Pool_WaterEdge` / `INT_Pool_WaterPlane` |
| `MESH_Ext_FloatingSteps` | Three illuminated marble entry steps bridging deck to Ground FFL | `MAT_Marble_CalacattaWhite` | No | No |
| `MESH_Ext_PlanterIslands` | White marble raised rectangular planter beds (poolside tree island, front-right border bed, central palm bed) + dark soil caps | `MAT_Marble_CalacattaWhite` | No | No |
| `MESH_Ext_DrivewayApron` | Right-side glossy paved carport approach & perimeter curb | `MAT_Marble_TerraceGloss` | No | No |

## 4. Technical WebGL Reflection Rules
- Keep `MESH_Pool_WaterPlane` perfectly flat at `Z = -0.05 m` with clean `[0, 1]` UV coordinates so Agent 2 can attach `MeshReflectorMaterial` and animated normal-map ripples directly without distortion.
- Keep `MESH_Ext_TerraceDeckGloss` strictly planar at `Z = 0.00 m` with zero overlapping faces against the pool coping.

## 5. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v003_pool.blend`.
- [ ] Zero z-fighting between water plane, pool coping, planter islands, and entry steps.
- [ ] `HOTSPOT_Pool_WaterEdge` and `INT_Pool_WaterPlane` placed cleanly at the infinity corner.
- [ ] Total triangles ≤ 18,000.
