# Global Definition of Done (DoD)
**Document Owner:** Lead Architect  
**Consumers:** Agent 1 & Agent 2

No task in `TASK_TRACKER.md` may transition to `VERIFIED` unless every applicable gate below passes with recorded evidence.

---

## 1. Documentation & Contract DoD
- [ ] Zero conflicts with `AGENT.md`, `PRD.md`, or locked ADRs in `DECISIONS.md`.
- [ ] All JSON files parse cleanly and validate against `contracts/schemas/*.json` with zero errors.
- [ ] No duplicate structured registries exist in Markdown when an authoritative JSON file exists.
- [ ] All cross-file references point to real paths in the repository.

## 2. Agent 1 — 3D Module (`3D_MOD_*`) DoD
- [ ] All meshes follow exact naming regex (`GRP_`, `MESH_`, `INT_`, `HOTSPOT_`, `MAT_`) with zero `.001` Blender auto-suffixes.
- [ ] Real-world metric scale (1 unit = 1 meter), transforms applied (`Scale = 1,1,1`), zero inverted normals or zero-area faces.
- [ ] Triangle count and texture resolutions are at or below the budget specified in `3D_MOD_*_SPEC.md`.
- [ ] Clean non-overlapping `UV1` (textures) and `UV2` (lightmap, where baked) channels.
- [ ] Incremental `.blend` checkpoint saved and inspected.

## 3. Agent 1 — Master Assembly & Export (`3D_ASM_MasterVilla` / Release `vX.Y.Z`) DoD
- [ ] Exported `.glb` file(s) validate with zero structural errors via glTF validator.
- [ ] All unbaked Blender procedural shaders have been baked to image textures or converted to valid glTF Principled BSDF materials.
- [ ] Every `CAM_*`, `TARGET_*`, `HOTSPOT_*`, `INT_*`, and `ANIM_*` entry in `contracts/object-mapping.json` exists verbatim inside the exported `.glb`.
- [ ] `artifacts/blender_exports/vX.Y.Z/asset-manifest.json` passes `asset-manifest.schema.json` with accurate SHA-256 checksums and measured VRAM/triangle metrics.
- [ ] 16:9 reference preview PNGs rendered from every `CAM_*` camera and visually inspected for lighting, scale, and framing.
- [ ] `MODEL_REPORT.md` written honestly with known limitations.
- [ ] All external HDRIs/textures logged in `THIRD_PARTY_LICENSES.md`.

## 4. Agent 2 — UI Component (`UI_CMP_*`) DoD
- [ ] TypeScript compiles cleanly (`tsc --noEmit` exits 0) with zero `any` bypasses and zero lint warnings.
- [ ] All colors, fonts, spacing, breakpoints, and z-index values read from `contracts/design-tokens.json`.
- [ ] All 3D node/camera/clip bindings read from `contracts/object-mapping.json` and verified against `asset-manifest.json`.
- [ ] All 17 specification sections in `UI_CMP_*_SPEC.md` satisfied (including loading, error, fallback, reduced-motion, and accessibility states).
- [ ] Unit tests pass; GPU resources created by the component dispose cleanly on unmount.

## 5. Final Website Release DoD
- [ ] Production build succeeds cleanly with self-hosted Draco/KTX2 decoders.
- [ ] Programmatic GLB inspection diff shows zero missing contracted identifiers.
- [ ] Real-browser verification completed on Desktop (1440×900) and Mobile (390×844) with **0 console errors** and **0 WebGL warnings/errors**.
- [ ] Visual parity screenshots captured and compared side-by-side against Agent 1's `previews/`.
- [ ] Target FPS, Core Web Vitals, VRAM caps, keyboard-only navigation, WCAG AA contrast, and No-WebGL static fallback verified and archived in `artifacts/qa_reports/`.
