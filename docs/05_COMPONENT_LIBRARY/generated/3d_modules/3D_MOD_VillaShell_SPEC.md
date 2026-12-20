# 3D Module Specification: Villa Architectural Shell (`3D_MOD_VillaShell`)

## 0. Metadata & Registry Link
- **Module ID:** `3D_MOD_VillaShell`
- **Owner:** Agent 1 (Blender 3D Production)
- **Blender Collection:** `COL_01_Architecture_Shell`
- **Parent Root Node:** `GRP_Arch_VillaShell`
- **Depends On:** `[]` (Wave 1 Foundation Module)
- **Triangle Budget:** `<= 45,000 tris` | **Draw Call Target:** `<= 22`

## 1. Architectural Purpose
Establishes the primary structural envelope, dramatic cantilevered slabs, signature double-height veined white marble pier, floor-to-ceiling architectural glazing, cantilevered timber-soffit rooftop pavilion, frameless balcony balustrades, and two-car carport with animated teak-slat garage door. Every interior and exterior module anchors directly to this shell's metric datum.

## 2. Metric Dimensions & Spatial Anchor
- **Bounding Box (Meters):** `24.0 m (X) × 15.5 m (Y) × 11.3 m (Z)` (per `ADR-003` Hero Proportions).
- **Vertical Levels:** Ground FFL `+0.45m`, First FFL `+4.25m`, Terrace FFL `+7.65m`, Pavilion Roof Top `+11.30m`.
- **Origin:** `(0, 0, 0)` aligned with `GRP_Villa_Root`.

## 3. Subcomponent Decomposition Table
| Node Name | Role & Architectural Detail | Material ID | Instanced? | Interactive / Animated? |
|---|---|---|---|---|
| `MESH_Arch_GroundSlabWalls` | Ground floor structural walls, interior partition cores, carport ceiling & columns | `MAT_Marble_CalacattaWhite` / Interior Plaster | No | No |
| `MESH_Arch_MarbleHeroPier` | Signature double-height central white veined marble volume with recessed LED groove | `MAT_Marble_CalacattaWhite` | No | `HOTSPOT_Arch_MarblePillar` / `INT_Arch_MarblePillar` |
| `MESH_Arch_FirstFloorCantilever` | Sweeping white cantilevered First Floor slab + dark bronze fascia edge trim | `MAT_Marble_CalacattaWhite` / `MAT_Metal_AnodizedBronze` | No | No |
| `MESH_Arch_TimberSoffits` | Warm teak wood plank underside linings on Ground overhang, First Floor & Rooftop Pavilion | `MAT_Wood_TeakSlats` | No | No |
| `MESH_Arch_TerracePavilion` | Setback rooftop pavilion structure + vertical timber clerestory privacy louvers | `MAT_Wood_TeakSlats` / `MAT_Metal_AnodizedBronze` | Louvers instanced | No |
| `MESH_Arch_CurtainWallMullions` | Slim dark anodized bronze vertical/horizontal window framing across all 3 levels | `MAT_Metal_AnodizedBronze` | No | No |
| `MESH_Arch_FixedGlazing` | Floor-to-ceiling clear architectural glazing panes + frameless First Floor balcony glass | `MAT_Glass_ArchitecturalClear` | No | No |
| `MESH_Living_SlidingGlass_PanelA` / `PanelB` | Operable ground-floor living room glass doors opening to pool terrace | `MAT_Glass_ArchitecturalClear` + `MAT_Metal_AnodizedBronze` | No | `ANIM_SlidingGlass_Open` / `INT_Living_SlidingGlass` |
| `MESH_Garage_MainDoor` | Wide horizontal teak-slat two-car garage door recessed inside right carport bay | `MAT_Wood_TeakSlats` | No | `ANIM_GarageDoor_Open` / `INT_Garage_MainDoor` |
| `MESH_Arch_InteriorStaircase` | Floating walnut tread staircase connecting Ground → First → Terrace with glass rail | `MAT_Wood_WalnutSatin` + `MAT_Glass_ArchitecturalClear` | Treads instanced | No |

## 4. Topology, Bevel & UV Rules
- Apply `0.01m` 1-segment bevel to all exposed marble corners, cantilevered fascia edges, and window mullions for clean twilight rim highlights.
- Ensure exact airtight wall/slab junctions so zero twilight sky leaks through interior floor/ceiling seams.
- Author non-overlapping `LightmapUV` (`UV2`) across all static walls, ceilings, and floors for Cycles interior bounce baking.

## 5. Interactive Proxies, Hotspots & Animations
- `HOTSPOT_Arch_MarblePillar` + `INT_Arch_MarblePillar` on front-facing marble pier (`Z = +3.2m`, offset `-0.2m` along `-Y`).
- `HOTSPOT_Garage_MainDoor` + `INT_Garage_MainDoor` centered on carport bay (`Z = +1.8m`), bound to `ANIM_GarageDoor_Open`.
- `HOTSPOT_Living_SlidingGlass` + `INT_Living_SlidingGlass` centered on living threshold, bound to `ANIM_SlidingGlass_Open`.

## 6. Module Acceptance Criteria
- [ ] Saved `blender_src/villa_v002_shell.blend`.
- [ ] Silhouette from `CAM_Exterior_Hero` matches the three-tier cantilevered massing of the reference twilight render.
- [ ] Animated garage and sliding glass doors open/close smoothly along axes without intersecting slabs or mullions.
- [ ] Total triangles ≤ 45,000; zero negative scales or inverted normals.
