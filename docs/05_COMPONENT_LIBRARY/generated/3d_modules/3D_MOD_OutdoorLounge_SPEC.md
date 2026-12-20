# 3D Module Specification: Poolside & Terrace Outdoor Furniture (`3D_MOD_OutdoorLounge`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_OutdoorLounge`
- **Owner:** Agent 1
- **Blender Collection:** `COL_04_Interior_Terrace`
- **Parent Root Node:** `GRP_Outdoor_LoungeSets`
- **Depends On:** `["3D_MOD_PoolAndTerrace", "3D_MOD_VillaShell"]`
- **Triangle Budget:** `<= 16,000 tris` | **Draw Call Target:** `<= 8`

## 1. Architectural Purpose
Populates both the **Ground Floor Poolside Overhang** (left wing visible in `CAM_Exterior_Hero` and `CAM_Pool_Deck`) and the **Terrace Floor Rooftop Pavilion** (`CAM_Terrace_Pavilion`, `FFL Z = +7.65 m`) with cohesive resort-grade lounge furniture.

## 2. Subcomponent Decomposition Table
| Node Name | Zone | Role & Detail | Material ID | Instanced? |
|---|---|---|---|---|
| `MESH_Outdoor_PoolSectional` | Ground Left Overhang | Low L-shaped outdoor teak & warm ivory linen lounge sofa matching hero render left bay | `MAT_Wood_TeakSlats` + `MAT_Fabric_WarmLinen` | No |
| `MESH_Outdoor_SunLoungers_01..02` | Pool Deck / Terrace | Minimalist teak sun loungers with padded linen mattresses | `MAT_Wood_TeakSlats` + `MAT_Fabric_WarmLinen` | **Yes** |
| `MESH_Terrace_LoungeSofa_01..02` | Terrace Pavilion (`Z=+7.65m`) | Pair of facing outdoor sofas framing a low stone fire-bowl / coffee table | `MAT_Wood_TeakSlats` + `MAT_Fabric_WarmLinen` | **Yes** |
| `MESH_Terrace_CoffeeTable` | Terrace Pavilion | Low architectural travertine/marble block table | `MAT_Marble_CalacattaWhite` | No |

## 3. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v008_outdoor.blend`.
- [ ] Ground pieces rest cleanly at `Z = +0.45 m` / `0.00 m`; terrace pieces rest at `Z = +7.65 m`.
- [ ] Total triangles ≤ 16,000.
