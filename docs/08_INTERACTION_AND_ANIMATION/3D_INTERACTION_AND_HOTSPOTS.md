# Raycasting, Spatial Hotspots & Animation Controller Spec
**Document Owner:** 3D Interaction Architect  
**Consumer:** Agent 2

---

## 1. Proxy-Based Raycasting (`INT_*`)
- Never raycast against the full 200,000-triangle villa mesh hierarchy on every `pointermove`.
- On GLB mount, collect ONLY the 6 lightweight `INT_*` proxy meshes listed in `contracts/object-mapping.json` into a dedicated `raycastTargets: THREE.Object3D[]` array.
- Set proxy materials to transparent invisible hit meshes (`opacity: 0`, `depthWrite: false`, `colorWrite: false`) so they cost zero fragment fill-rate while remaining raycastable.
- Throttle pointer hover raycasting to `~30 Hz` (or skip while dragging camera orbit) and distinguish click vs. drag using a `< 6px` pointer movement threshold so orbiting past the sofa does not accidentally open the Sofa Inspector.

---

## 2. 3D-to-2D Projected Hotspot Pins (`HOTSPOT_*`)
- Maintain DOM refs for each active zone's hotspot badges.
- Inside `useFrame`:
  1. Project each `HOTSPOT_*` Empty's world position via reusable `tempVec.project(camera)` (zero allocations).
  2. Check frustum visibility (`z <= 1`, within viewport bounds).
  3. Apply direct GPU-composited `el.style.transform = translate3d(${x}px, ${y}px, 0)` without invoking React `setState`.
- Filter visible pins by active zone (e.g., show exterior pins in `ZONE_EXTERIOR_HERO` / `ZONE_POOL_DECK`; show interior sofa & chandelier pins in `ZONE_LIVING_ROOM`) to prevent visual clutter.

---

## 3. NLA Animation Controller (`ANIM_*`)
Wrap `THREE.AnimationMixer` in a clean typed controller managing all 3 contracted clips:
- **`ANIM_GarageDoor_Open` & `ANIM_SlidingGlass_Open`:**
  - `clampWhenFinished = true`, `loop = THREE.LoopOnce`.
  - Toggle forward (`timeScale = +1`) to open, reverse (`timeScale = -1`) to close cleanly from current timestamp even if toggled mid-flight.
- **`ANIM_Sofa_ExplodeView`:**
  - Supports both animated play/reverse toggle AND continuous normalized scrubbing (`0.0` assembled → `1.0` exploded) driven by `UI_CMP_ComponentShowcasePanel`.
- Update `mixer.update(Math.min(delta, 0.05))` inside `useFrame` (clamping `delta` protects animations from jumping abruptly after background tab throttling).
