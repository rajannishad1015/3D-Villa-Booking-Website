# Camera & Animation Authoring Pipeline
**Document Owner:** 3D Pipeline & Motion Architect  
**Consumers:** Agent 1 (Authoring) & Agent 2 (Runtime Playback)  
**Contract Binding:** `contracts/object-mapping.json`

---

## 1. Authored Camera & Target Empty Catalog
Every camera MUST have a paired `TARGET_*` Empty placed at its exact focal point and be tracked in Blender via a `Track To` constraint (baked/exported cleanly as position + vertical FOV). Aspect ratio standard: **16:9 (`1920×1080`)**, `clip_start = 0.1m`, `clip_end = 150.0m`.

| Camera Name | Paired Target Empty | Vertical FOV (glTF) | Architectural Framing Goal |
|---|---|---|---|
| `CAM_Exterior_Hero` | `TARGET_Exterior_Hero` | `39.6°` (~35mm eq.) | Matches reference hero render: low three-quarter perspective across infinity pool capturing left palms, marble pier, double-height glazing, cantilevered balcony, rooftop pavilion, and carport. |
| `CAM_Pool_Deck` | `TARGET_Pool_Deck` | `42.0°` | Water-level perspective along infinity pool edge looking toward sliding glass living threshold and poolside lounge. |
| `CAM_Interior_Living` | `TARGET_Interior_Living` | `48.0°` | Eye-level (`Z = 1.55m` above Ground FFL) wide shot showcasing modular Sofa, wall-mounted TV unit, coffee table, chandelier, and pool view through glass. |
| `CAM_Interior_KitchenDining` | `TARGET_Interior_KitchenDining` | `48.0°` | Framing waterfall marble kitchen island, dining table/chairs, and warm wood cabinetry. |
| `CAM_Interior_MasterBed` | `TARGET_Interior_MasterBed` | `46.0°` | First-floor Master Suite eye-level view framing bed, warm wood backdrop, and glass balcony horizon. |
| `CAM_Terrace_Pavilion` | `TARGET_Terrace_Pavilion` | `45.0°` | Rooftop lounge angle highlighting timber-slat overhang, recessed linear cove light, and twilight vista. |
| `CAM_Overview_Aerial` | `TARGET_Overview_Aerial` | `36.0°` | Elevated isometric/dollhouse three-quarter aerial revealing all three levels, roof massing, pool, and driveway layout. |
| `CAM_Detail_Facade` | `TARGET_Detail_Facade` | `35.0°` | Tight architectural detail on the Calacatta marble pier, LED cove channel, and brass vertical wall sconce. |
| `CAM_Detail_Sofa` | `TARGET_Detail_Sofa` | `38.0°` | Clean three-quarter product-focus angle on the Living Room Sofa with clearance on all sides for exploded subcomponent animation. |
| `CAM_Detail_Garage` | `TARGET_Detail_Garage` | `40.0°` | Focused view on the two-car carport, glossy stone paving, and horizontal teak-slat garage door. |

---

## 2. NLA Animation Track Specifications (`30 FPS`)
All interactive animations MUST be pushed down to named **NLA Tracks** matching `contracts/object-mapping.json -> animations`:

| NLA Clip Name | Duration | Affected Nodes | Keyframe Motion Spec |
|---|---|---|---|
| `ANIM_GarageDoor_Open` | `2.0 s` (60 frames) | `MESH_Garage_MainDoor` | Frame 0: closed flush (`Z = 0`). Frame 60: smoothly translated upward + tilted overhead into carport ceiling recess without penetrating the First Floor slab (`Z = +2.45m`). Ease-in-out Bezier. |
| `ANIM_SlidingGlass_Open` | `1.8 s` (54 frames) | `MESH_Living_SlidingGlass_PanelA`, `MESH_Living_SlidingGlass_PanelB` | Frame 0: closed sealed mullions. Frame 54: panels glide cleanly along recessed floor track stacking behind fixed side glazing with zero z-fighting. |
| `ANIM_Sofa_ExplodeView` | `2.2 s` (66 frames) | `MESH_Sofa_Frame`, `MESH_Sofa_Legs`, `MESH_Sofa_SeatCushions`, `MESH_Sofa_BackCushions`, `MESH_Sofa_ArmrestLeft`, `MESH_Sofa_ArmrestRight` | Frame 0: fully assembled living room sofa. Frame 66: clean architectural exploded diagram matching the concept board—Legs drop `-0.22m`, Frame stays anchored, Armrests slide `±0.32m` outward along local X, Seat Cushions lift `+0.28m`, Back Cushions lift `+0.52m` and shift `-0.22m` backward. Zero mesh intersection throughout flight. |

---

## 3. Export Animation Hygiene
- Export glTF with `Group by NLA Track` enabled and `Sampling Rate = 1` (bake constraints cleanly).
- Ensure Frame 0 of every clip is the **default resting state** (Doors closed, Sofa assembled) so the villa loads cleanly even before animation mixer initialization.
