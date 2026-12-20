# 3D Module Specification: Tropical Landscaping & Palms (`3D_MOD_Landscaping`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_Landscaping`
- **Owner:** Agent 1
- **Blender Collection:** `COL_06_Landscaping_Foliage`
- **Parent Root Node:** `GRP_Ext_Landscaping`
- **Depends On:** `["3D_MOD_PoolAndTerrace"]`
- **Triangle Budget:** `<= 32,000 tris` (unique base meshes; instanced cleanly) | **Draw Call Target:** `<= 12`

## 1. Architectural Purpose
Frames the twilight architectural silhouette with tall tropical coconut/royal palms flanking the left and right hero edges, a sculpted multi-trunk courtyard tree rising from the poolside marble island, and lush tropical agave/fern planter shrubs catching warm ground uplighting.

## 2. Subcomponent Decomposition Table (Instancing Mandatory)
| Node Name | Role & Detail | Material ID | Instanced? | Budget |
|---|---|---|---|---|
| `MESH_Foliage_PalmHero_01..06` | Tall curved ringed trunks (`8–11m`) with layered alpha-cutout palm frond cards framing left/right exterior | `MAT_Foliage_TropicalPalm` + Palm Bark | **Yes** (1–2 shared Mesh Data blocks, varied scale/Z-rotation) | ≤ 10,000 tris unique |
| `MESH_Foliage_CourtyardTree` | Sculpted ornamental multi-stem tree (`4.2m`) in left-center poolside planter catching warm LED uplight | `MAT_Foliage_TropicalPalm` + Bark | No (hero centerpiece) | ≤ 9,000 tris |
| `MESH_Foliage_PlanterPalmSmall_01..04` | Compact fan palms in central marble pier planter & foreground beds | `MAT_Foliage_TropicalPalm` | **Yes** | ≤ 5,000 tris unique |
| `MESH_Foliage_TropicalShrub_01..16` | Broad-leaf tropical planter clusters & background perimeter hedge silhouettes | `MAT_Foliage_TropicalPalm` | **Yes** | ≤ 8,000 tris unique |

## 3. WebGL Foliage Optimization Law
- **Alpha Cutoff (`MASK`) Only:** Never use alpha-blending (`BLEND`) on foliage cards; use `alphaMode: MASK` (`alphaCutoff: 0.5`) so palm fronds never sort backward against glass walls or pool water.
- **No Dense Sculpted Individual Leaves:** Use clean curved frond/leaf-cluster cards with baked normal/roughness maps so foliage looks lush from `CAM_Exterior_Hero` without blowing the 200K scene triangle cap.

## 4. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v007_foliage.blend`.
- [ ] Framing palms enhance `CAM_Exterior_Hero` edges without obstructing the marble pier, upper balcony, or carport.
- [ ] Repeated plants share Mesh Data blocks; zero foliage penetrates walls or glass panes.
