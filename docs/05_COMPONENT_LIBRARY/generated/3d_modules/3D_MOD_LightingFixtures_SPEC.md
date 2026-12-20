# 3D Module Specification: Architectural Lighting & Emissive Coves (`3D_MOD_LightingFixtures`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_LightingFixtures`
- **Owner:** Agent 1
- **Blender Collection:** `COL_07_Lighting_And_Emissives`
- **Parent Root Node:** `GRP_Lighting_Fixtures`
- **Depends On:** `["3D_MOD_VillaShell", "3D_MOD_PoolAndTerrace", "3D_MOD_LivingRoomSet"]`
- **Triangle Budget:** `<= 15,000 tris` | **Draw Call Target:** `<= 10`

## 1. Architectural Purpose
Provides the defining **visual signature** of the twilight villa: razor-clean continuous recessed linear LED cove strips along every cantilevered overhang, marble pier perimeter, floating step riser, and planter base—paired with a sculptural brushed-brass living room chandelier, the tall vertical marble pier sconce, and landscape uplight bollards.

## 2. Subcomponent Decomposition Table
| Node Name | Location | Role & Detail | Material ID | Instanced? | Interactive? |
|---|---|---|---|---|---|
| `MESH_Light_CoveStrips_All` | Soffit perimeters, marble pier edge, entry step risers, planter bases | Merged ultra-clean slim (`0.025m` wide) linear emissive diffuser strips recessed `0.015m` into fascia/steps | `MAT_Emissive_WarmLED_3000K` | Merged single draw call! | Controlled via Twilight/Daylight preset |
| `MESH_Living_Chandelier` | Ground Living Room ceiling | Sculptural warm brushed-brass architectural ring/tiered chandelier with warm emissive diffusers | `MAT_Metal_BrushedBrass` + `MAT_Emissive_WarmLED_3000K` | No | `HOTSPOT_Living_Chandelier` / `INT_Living_Chandelier` |
| `MESH_Arch_VerticalSconce` | Central Calacatta Marble Hero Pier | Tall slender vertical fluted brass & warm-LED wall sconce matching hero render centerpiece | `MAT_Metal_BrushedBrass` + `MAT_Emissive_WarmLED_3000K` | No | Part of Facade detail |
| `MESH_Ext_WallSconces_01..08` | Exterior balcony & facade piers | Slim architectural up/down dark bronze wall sconces | `MAT_Metal_AnodizedBronze` + `MAT_Emissive_WarmLED_3000K` | **Yes** | No |
| `MESH_Ext_PlanterUplights_01..10` | Planter beds & palm bases | Compact dark bronze cylindrical ground uplights & pathway bollards | `MAT_Metal_AnodizedBronze` + `MAT_Emissive_WarmLED_3000K` | **Yes** | No |

## 3. Selective Bloom Parity Rule
Keep all linear cove strips cleanly recessed (avoiding overlap/z-fighting against concrete fascia) and assigned exclusively to `MAT_Emissive_WarmLED_3000K` so Agent 2 can adjust emissive intensity dynamically between Twilight (`2.4`) and Daylight (`0.6`) without modifying geometry.

## 4. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v009_lights.blend`.
- [ ] Zero z-fighting between `MESH_Light_CoveStrips_All` and architectural slabs/steps.
- [ ] All linear coves read as continuous crisp golden ribbons in `CAM_Exterior_Hero` twilight render.
- [ ] Total triangles ≤ 15,000.
