# Blender Production Workflow & Scene Setup Standards
**Document Owner:** Blender Pipeline Architect  
**Consumer:** Agent 1 (Blender 3D Production Agent)  
**Upstream Dependency:** `docs/06_ASSET_HANDOFF/ASSET_CONTRACT.md`

---

## 1. Scene Initialization & Metric Units
Before modeling any geometry, Agent 1 MUST configure the master Blender scene (`blender_src/villa_v001_setup.blend`) identically:
- **Unit System:** `METRIC`
- **Unit Scale:** `1.0` (`1 Blender Unit = 1.0 Meter`)
- **Length Unit:** `Meters`
- **Frame Rate:** `30 FPS` (standard across all `ANIM_*` clips)
- **World Origin Policy:** World origin `(0, 0, 0)` sits at the **ground-level center of the villa's main entrance/pool terrace elevation (`Z = 0.0m` in Blender)** so finished Ground Floor slab top sits at `+0.45m` (three illuminated marble entry steps of `0.15m` riser each).
- **Front Orientation:** The primary hero facade (facing the infinity pool and `CAM_Exterior_Hero`) faces **Blender `-Y`** so that upon glTF `+Y Up` export it faces **WebGL `+Z`** cleanly toward the opening camera.

---

## 2. Mutually Exclusive 8-Collection Outliner Hierarchy
To resolve overlapping Exterior/Outdoor categories, Agent 1 MUST organize every object inside exactly one of these collections—and parent all exportable objects under root Empty `GRP_Villa_Root`:

```text
Scene Collection
├── COL_00_Working_NoExport           # [EXCLUDED FROM EXPORT] Reference grids, temp cutters, Cycles preview lights
├── COL_01_Architecture_Shell         # Ground/First/Terrace slabs, marble pillars, glazing, cantilevers, stairs, garage door
├── COL_02_Interior_Ground            # Living Room Set (Sofa assembly, TV unit), Dining Set, Kitchen Island
├── COL_03_Interior_First             # Master Bedroom Suite, upper corridor & balcony elements
├── COL_04_Interior_Terrace           # Rooftop pavilion seating & outdoor terrace lounge
├── COL_05_Exterior_Hardscape_Pool    # Infinity pool basin, water plane, glossy terrace deck, steps, planters, driveway
├── COL_06_Landscaping_Foliage        # Instanced palms, courtyard tree, planter shrubs
├── COL_07_Lighting_And_Emissives     # LED cove strip meshes, chandelier, vertical marble sconce, uplights
└── COL_08_Cameras_Hotspots_Triggers  # All CAM_*, TARGET_*, HOTSPOT_*, INT_* raycast proxies
```

---

## 3. Pivot, Origin & Transform Hygiene
1. **Static Architectural Geometry:** Apply Rotation & Scale (`scale = (1, 1, 1)`, `rotation = (0, 0, 0)`). Never leave negative scale (`-1`) from mirroring—always apply scale and recalculate outward normals (`Shift+N`).
2. **Animated Elements:** Place object origin precisely on the real mechanical pivot:
   - `MESH_Garage_MainDoor`: Origin on top/hinge rail axis (or vertical slide track center).
   - `MESH_Living_SlidingGlass`: Origin on bottom floor track along slide axis.
   - `GRP_Living_SofaAssembly`: Origin at floor-contact geometric center of the sofa footprint so exploded subcomponents expand symmetrically outward.
3. **Instanced Assets:** Repeated palms, dining chairs, planter uplights, and balcony railing posts MUST share Mesh Data blocks (`Alt+D` linked duplicates) to preserve glTF/WebGL instancing efficiency.

---

## 4. Mandatory Incremental Checkpointing
Save a clean checkpoint inside `blender_src/` before every destructive operation, module integration, UV bake, or export:
- `villa_v001_setup.blend`
- `villa_v002_shell.blend`
- `villa_v003_pool.blend`
- `villa_v004_living.blend` ... through `villa_v010_master.blend`.
Purge unused orphan data blocks before final export so deleted test meshes/textures never bloat the `.glb`.
