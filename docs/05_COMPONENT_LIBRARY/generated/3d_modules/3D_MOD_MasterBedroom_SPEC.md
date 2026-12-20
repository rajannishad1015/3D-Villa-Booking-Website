# 3D Module Specification: First Floor Master Bedroom Suite (`3D_MOD_MasterBedroom`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_MasterBedroom`
- **Owner:** Agent 1
- **Blender Collection:** `COL_03_Interior_First`
- **Parent Root Node:** `GRP_First_MasterBedroom`
- **Depends On:** `["3D_MOD_VillaShell"]`
- **Triangle Budget:** `<= 22,000 tris` | **Draw Call Target:** `<= 10`

## 1. Architectural Purpose
Furnishes the cantilevered First Floor Master Suite (`FFL Z = +4.25 m`), creating warm illuminated depth visible through the upper wraparound glass balustrade at twilight and delivering an inviting interior destination for `CAM_Interior_MasterBed`.

## 2. Subcomponent Decomposition Table
| Node Name | Role & Detail | Material ID | Instanced? |
|---|---|---|---|
| `MESH_Bed_KingFrame` | Low-profile floating walnut platform king bed (`2.2m × 2.3m`) with upholstered headboard panel | `MAT_Wood_WalnutSatin` + `MAT_Fabric_WarmLinen` | No |
| `MESH_Bed_BeddingSet` | Clean low-poly draped linen duvet, folded throw blanket, and 4 layered pillows | `MAT_Fabric_WarmLinen` | No |
| `MESH_Bed_Nightstands_01..02` | Matching cantilevered walnut bedside tables with brass accent pulls | `MAT_Wood_WalnutSatin` + `MAT_Metal_BrushedBrass` | **Yes** |
| `MESH_Bed_WardrobeWall` | Smoked-glass & bronze-framed walk-in wardrobe display wall with subtle warm interior strip light | `MAT_Metal_AnodizedBronze` + `MAT_Glass_ArchitecturalClear` | No |
| `MESH_Bed_LoungeChair` | Single accent armchair + side table positioned near the panoramic balcony glass | `MAT_Fabric_WarmLinen` + `MAT_Wood_WalnutSatin` | No |

## 3. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v006_bedroom.blend`.
- [ ] All furniture sits flush on First Floor slab (`Z = +4.25 m`) with zero clipping through balcony mullions.
- [ ] Visually warm and legible through First Floor glass from `CAM_Exterior_Hero`.
- [ ] Total triangles ≤ 22,000.
