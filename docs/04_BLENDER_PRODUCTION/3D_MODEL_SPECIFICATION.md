# Master 3D Model & Architectural Specification
**Document Owner:** 3D Architectural Lead  
**Consumer:** Agent 1 (Agent 2 Reference)  
**Canonical Scale Reference:** `contracts/project-config.json -> scaleAuthority` (`ADR-003`)

---

## 1. Architectural Program & Metric Coordinate Envelope
Per locked `ADR-003`, the master villa uses the **Hero Visual Proportions** envelope in real-world meters:
- **Site Lot Envelope:** `34.0 m` (Width, X: `-17.0` to `+17.0`) × `28.0 m` (Depth, Y: `-14.0` to `+14.0`).
- **Villa Structural Footprint:** `24.0 m` wide × `15.5 m` deep.
- **Vertical Floor Elevations (Blender Z-axis):**
  - Site Pool Deck / Driveway Datum: `Z = 0.00 m`
  - Infinity Pool Water Level: `Z = -0.05 m` (basin floor `-1.45 m`)
  - Ground Floor Finished Slab (`FFL`): `Z = +0.45 m` (3 illuminated marble steps × `0.15 m`)
  - First Floor Slab (`FFL`): `Z = +4.25 m` (`3.80 m` Ground Floor floor-to-floor height, double-height void over central atrium/living entry)
  - Terrace Floor Slab (`FFL`): `Z = +7.65 m` (`3.40 m` First Floor floor-to-floor height)
  - Rooftop Pavilion Cantilever Soffit: `Z = +10.85 m` (`3.20 m` pavilion height, fascia top `+11.30 m`)

---

## 2. Structural Zone Breakdown (Left-to-Right Facing Hero Facade)
1. **Left Wing (West, `X = -12.0` to `-4.0`):**
   - Ground-level poolside lounge overhang with timber-lined soffit and recessed linear LED border.
   - Upper-level glazed corner room with slim cantilevered dark fascia and warm wood underside.
   - Courtyard feature tree growing from a flush marble planter island projecting into the pool edge.
2. **Central Hero Pier & Atrium (`X = -4.0` to `+2.0`):**
   - Signature double-height **Calacatta veined white marble architectural volume** wrapping vertically from Ground to First Floor roof with a recessed warm LED light channel along its perimeter edge and a tall vertical brushed-brass architectural wall sconce.
   - Double-height entry glazing and floating illuminated entry steps rising from the glossy terrace deck.
3. **Right Wing — Main Living & Cantilevered First Floor (`X = +2.0` to `+12.0`):**
   - **Ground Floor:** Expansive floor-to-ceiling sliding glass living room (revealing warm chandelier, wall-mounted TV, modular sofa, dining set) transitioning right into a wide **two-car covered carport** backed by a warm horizontal teak-slat garage door (`ANIM_GarageDoor_Open`).
   - **First Floor:** Dramatic cantilevered concrete/marble slab ringed with recessed linear LED underside strip, frameless glass balcony balustrade, and full-width glazed Master Suite.
   - **Terrace Floor:** Setback cantilevered rooftop timber-soffit pavilion featuring vertical wood privacy louvers and illuminated overhang.

---

## 3. Modeling, Topology & UV Standards
- **Hard-Surface Architectural Cleanliness:** Use clean quads and controlled bevels (`0.008m–0.015m` 1–2 segment chamfer on marble slabs, mullions, and wood fascia) so specular twilight highlights catch realistic architectural edges without high-poly SubD bloat.
- **No Unseen Interior Backfaces:** Delete completely occluded faces (e.g., bottoms of fixed foundation slabs, backs of wall-mounted cabinets) to conserve triangles and UV lightmap texel density.
- **Dual UV Channel Mandate:**
  - `UVMap` (`UV0` in glTF): Tileable real-world texel density (`~512 px/m` for architecture, `~1024 px/m` for hero furniture like the Sofa) allowing overlapping islands for crisp wood/marble/linen tiling.
  - `LightmapUV` (`UV1` in glTF): Strictly non-overlapping, margin-padded (`0.004` island margin) atlas for Cycles baked indirect lighting + ambient occlusion on static architectural surfaces.
- **Triangle & Object Budgets:** Total scene MUST remain **≤ 200,000 triangles** and **≤ 120 draw calls** across all modules (`contracts/component-registry.json` lists per-module caps).

---

## 4. LOD, Instancing & Hotspot/Raycast Proxy Rules
- **Instancing (Mandatory):** Palms (`3D_MOD_Landscaping`), dining chairs, planter shrubs, outdoor loungers, and linear step uplights MUST use shared instanced Mesh Data.
- **Raycast Proxies (`INT_*`):** Every interactive target (Sofa, Garage Door, Sliding Glass, Marble Pillar, Pool Water, Chandelier) includes a lightweight invisible box/convex proxy (`≤ 48 tris`, assigned a dummy non-rendered flag or hidden at runtime by Agent 2) so Three.js raycasting runs in `< 0.1 ms`.
- **Hotspot Anchors (`HOTSPOT_*`):** Empty Plain Axes placed `0.15m–0.30m` offset from the visible architectural surface along the outward normal so 3D-to-2D projected pins never clip inside walls or cushions.
