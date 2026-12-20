# 3D Module Specification: Dining Set & Contemporary Kitchen (`3D_MOD_DiningAndKitchen`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_DiningAndKitchen`
- **Owner:** Agent 1
- **Blender Collection:** `COL_02_Interior_Ground`
- **Parent Root Node:** `GRP_Ground_DiningKitchen`
- **Depends On:** `["3D_MOD_VillaShell"]`
- **Triangle Budget:** `<= 24,000 tris` | **Draw Call Target:** `<= 12`

## 1. Architectural Purpose
Furnishes the open-plan Ground Floor Dining and Kitchen zone visible from `CAM_Interior_KitchenDining` and partially visible through the glazed atrium in exterior shots.

## 2. Subcomponent Decomposition Table
| Node Name | Role & Detail | Material ID | Instanced? |
|---|---|---|---|
| `MESH_Kitchen_Island` | Sculptural waterfall Calacatta white marble kitchen island (`3.4m × 1.1m × 0.92m`) with recessed under-counter LED strip | `MAT_Marble_CalacattaWhite` + `MAT_Wood_WalnutSatin` | No |
| `MESH_Kitchen_CabinetWall` | Floor-to-ceiling flat-panel walnut cabinetry, recessed dark bronze appliance niches, backsplash | `MAT_Wood_WalnutSatin` + `MAT_Metal_AnodizedBronze` | No |
| `MESH_Kitchen_BarStools_01..04` | 4 minimalist bronze-frame & linen upholstered counter stools tucked neatly along island overhang | `MAT_Metal_AnodizedBronze` + `MAT_Fabric_WarmLinen` | **Yes** |
| `MESH_Dining_Table` | 8-seater satin walnut architectural slab dining table (`2.6m × 1.1m × 0.76m`) | `MAT_Wood_WalnutSatin` | No |
| `MESH_Dining_Chairs_01..08` | 8 curved walnut & warm linen dining chairs spaced cleanly around table | `MAT_Wood_WalnutSatin` + `MAT_Fabric_WarmLinen` | **Yes** |

## 3. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v005_kitchen.blend`.
- [ ] All chairs and bar stools share instanced Mesh Data and sit flush at Ground FFL `+0.45 m`.
- [ ] Minimum `0.95 m` clear circulation aisle maintained between kitchen island and dining chairs so `CAM_Interior_KitchenDining` frames cleanly.
- [ ] Total triangles ≤ 24,000.
