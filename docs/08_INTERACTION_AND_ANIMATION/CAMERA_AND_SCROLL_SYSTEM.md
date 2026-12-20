# Camera Rig, Zone Flights & Input Arbitration Spec
**Document Owner:** 3D Interaction Architect  
**Consumer:** Agent 2  
**Contract Sources:** `contracts/object-mapping.json`, `contracts/scene-configuration.json`

---

## 1. Contract-Driven Camera Rig Architecture
1. On scene load, resolve world-space `Vector3` positions for every `CAM_*` and `TARGET_*` node exported by Agent 1 (plus vertical FOV from the glTF camera node).
2. Store resolved camera transforms in an immutable runtime lookup map keyed by `zoneId` and `hotspotId`.
3. Never hardcode numeric `(x, y, z)` coordinates in TypeScript.

---

## 2. Smooth Zone Flights & Wall-Clearance Waypoints
- **Intra-Zone / Exterior Flights (`1200ms`):** Interpolate camera position and lookAt target using `cameraSmooth` cubic-bezier easing while temporarily disabling user orbit drag (`controls.enabled = false`) to prevent tug-of-war jitter.
- **Cross-Floor / Exterior ↔ Interior Flights (`1800–2200ms`):** Route transitions through safe architectural threshold waypoints (e.g., gliding cleanly through the living room terrace glass axis or over an elevated exterior arc when switching between Ground Floor and Terrace Floor) so the camera NEVER slices awkwardly through opaque concrete slabs or marble walls.
- **Reduced Motion:** When `prefers-reduced-motion: reduce` is active, cut directly to the destination camera pose with a brief `180ms` dark cross-fade.

---

## 3. Per-Zone Clamped Orbit & Mobile Framing
- Apply exact `orbitLimits` (`minPolarDeg`, `maxPolarDeg`, `minAzimuthDeg`, `maxAzimuthDeg`, `minDistanceM`, `maxDistanceM`) from `contracts/object-mapping.json` upon arrival in every zone.
- Enforce a universal floor safety guard (`camera.position.y >= activeFloorFFL + 0.35m`) so users can never push the camera beneath the pool deck or interior slabs.
- **Portrait Mobile FOV Boost:** When `window.innerHeight > window.innerWidth`, apply `+8°` vertical FOV boost (`mobileFovBoostDeg`) capped cleanly so wide exterior vistas (palms, marble pier, carport) fit naturally without edge clipping.

---

## 4. Scroll & Touch Input Arbitration
- **Desktop Wheel:** Zooms smoothly within the active zone's `[minDistanceM, maxDistanceM]` clamp; does NOT hijack scroll inside open Inspector or Floor Plan drawers.
- **Mobile Touch:** Single-finger drag orbits, two-finger pinch zooms; touching inside any HUD bar, bottom sheet, or slider stops propagation cleanly (`stopPropagation()`) so UI gestures never spin the villa accidentally.
