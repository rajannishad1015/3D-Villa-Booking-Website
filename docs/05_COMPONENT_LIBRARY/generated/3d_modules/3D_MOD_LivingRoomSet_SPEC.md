# 3D Module Specification: Living Room Set & Decomposed Modular Sofa (`3D_MOD_LivingRoomSet`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_LivingRoomSet`
- **Owner:** Agent 1
- **Blender Collection:** `COL_02_Interior_Ground`
- **Parent Root Node:** `GRP_Living_RoomSet`
- **Depends On:** `["3D_MOD_VillaShell"]`
- **Triangle Budget:** `<= 28,000 tris` | **Draw Call Target:** `<= 14`

## 1. Architectural Purpose
Anchors the Ground Floor Living Room visible both through the exterior floor-to-ceiling glazing and up close in `CAM_Interior_Living` and `CAM_Detail_Sofa`. Crucially, the **Hero Modular Sofa** serves as the showcase demonstration of hierarchical component breakdown (Frame, Legs, Back Cushions, Seat Cushions, Left Armrest, Right Armrest, Fabric & Walnut Materials) and drives the interactive exploded-view animation (`ANIM_Sofa_ExplodeView`).

## 2. Metric Dimensions & Spatial Anchor
- **Zone:** Ground Floor Main Living Room (`FFL Z = +0.45 m`), facing the wall-mounted TV unit and aligned with the sliding glass view toward the infinity pool.
- **Modular Sofa Footprint:** `3.20 m (W) × 1.15 m (D) × 0.82 m (H)`, origin at floor-contact geometric center (`GRP_Living_SofaAssembly`).

## 3. Subcomponent Decomposition Table (Hero Sofa + Living Room)
| Node Name | Role & Detail | Material ID | Instanced? | Interactive / Animated? |
|---|---|---|---|---|
| `GRP_Living_SofaAssembly` | Empty root parent for all 6 modular sofa subcomponents | — | No | `HOTSPOT_Living_SofaMain` / `INT_Living_SofaMain` |
| `MESH_Sofa_Frame` | Exposed architectural satin walnut wood perimeter base frame & slatted deck | `MAT_Wood_WalnutSatin` | No | `ANIM_Sofa_ExplodeView` (anchor) |
| `MESH_Sofa_Legs` | 4 tapered solid walnut cylindrical/angled legs + subtle brass floor glides | `MAT_Wood_WalnutSatin` + `MAT_Metal_BrushedBrass` | Yes (internal symmetry) | `ANIM_Sofa_ExplodeView` (drops `-0.22m`) |
| `MESH_Sofa_SeatCushions` | 3 plush beveled rectangular seat cushions with subtle piped edge seams | `MAT_Fabric_WarmLinen` | No | `ANIM_Sofa_ExplodeView` (lifts `+0.28m`) |
| `MESH_Sofa_BackCushions` | 3 structured lumbar/back cushions + accent throw pillows | `MAT_Fabric_WarmLinen` | No | `ANIM_Sofa_ExplodeView` (lifts `+0.52m`, back `-0.22m`) |
| `MESH_Sofa_ArmrestLeft` | Left upholstered linen bolster/arm panel with concealed joinery underside | `MAT_Fabric_WarmLinen` | No | `ANIM_Sofa_ExplodeView` (slides `-0.32m` X) |
| `MESH_Sofa_ArmrestRight` | Right upholstered linen bolster/arm panel (mirrored cleanly, transforms applied) | `MAT_Fabric_WarmLinen` | No | `ANIM_Sofa_ExplodeView` (slides `+0.32m` X) |
| `MESH_Living_CoffeeTable` | Low monolithic Calacatta marble & dark bronze base coffee table (`1.5m × 0.9m × 0.36m`) | `MAT_Marble_CalacattaWhite` + `MAT_Metal_AnodizedBronze` | No | No |
| `MESH_Living_TVUnit` | Floating walnut media console + large ultra-slim matte-black architectural wall TV (`85"`) | `MAT_Wood_WalnutSatin` + `MAT_Metal_AnodizedBronze` | No | No |
| `MESH_Living_AreaRug` | Low-pile woven neutral wool area rug (`4.2m × 3.2m`, `0.012m` thick) grounding the seating group | `MAT_Fabric_WarmLinen` (darker oat variant) | No | No |
| `MESH_Living_AccentDecor` | Minimal sculpted ceramic vases & architectural books on coffee table / console | `MAT_Marble_CalacattaWhite` + `MAT_Metal_BrushedBrass` | No | No |

## 4. Exploded-View Modeling Requirement
Because users can trigger `ANIM_Sofa_ExplodeView` and orbit 360° around the separated parts, **do NOT delete the hidden underside of the cushions, inner sides of the armrests, or top slats of `MESH_Sofa_Frame`**. Every single one of the 6 sofa subcomponents must be completely closed, manifold, and textured cleanly on all 6 sides.

## 5. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v004_living.blend`.
- [ ] All 6 sofa subcomponent node names match `contracts/object-mapping.json` verbatim.
- [ ] `ANIM_Sofa_ExplodeView` runs cleanly from Frame 0 (assembled) to Frame 66 (exploded) with zero clipping and clean underside/joinery geometry.
- [ ] Total triangles ≤ 28,000.
