# Maintenance, Asset Upgrade Workflow & Troubleshooting Runbook
**Document Owner:** Operations Lead  
**Consumers:** Human Lead, Agent 1, Agent 2

---

## 1. Safe Post-Launch 3D Asset Upgrade Playbook (`v1.0.0` → `v1.1.0`)
1. Agent 1 branches from `blender_src/villa_v010_master.blend`, applies approved updates, validates, and publishes new immutable folder `artifacts/blender_exports/v1.1.0/`.
2. Human Lead inspects `v1.1.0/previews/*.png` and `MODEL_REPORT.md` (Gate 1).
3. Update `contracts/project-config.json -> activeAssetVersion` to `"1.1.0"`.
4. Agent 2 runs `pnpm run validate:glb` and `pnpm run test:e2e` comparing live browser screenshots against `v1.1.0/previews/`.
5. Deploy via CI/CD; immutable URL paths guarantee zero stale-cache collisions for returning visitors.

---

## 2. Common Troubleshooting Matrix

| Symptom | Likely Root Cause | Resolution |
|---|---|---|
| **Scene looks pitch black in browser** | Missing/404 HDRI file, `environmentIntensity: 0`, or unbaked Blender procedural shader exported as empty black PBR. | Check Network tab for `.hdr` 200 OK; inspect GLB materials; if procedural nodes were unbaked, log `CONTRACT_BLOCKER` to Agent 1. |
| **White Calacatta marble glows blinding white** | Selective Bloom `luminanceThreshold` set `< 1.0`, causing bright marble reflections to trigger bloom. | Keep `luminanceThreshold >= 1.1` and ensure only `MAT_Emissive_WarmLED_3000K` pushes HDR luminance `> 1.1`. |
| **Palm fronds show boxy white/black halos or sort behind glass** | Foliage material exported with `alphaMode: BLEND` instead of `MASK`. | Log `CONTRACT_BLOCKER` to Agent 1 to switch `MAT_Foliage_TropicalPalm` to Alpha Clip (`MASK`, cutoff `0.5`). |
| **Mobile Safari crashes / reloads page** | Decoded texture VRAM exceeded ~90–120 MB or `4096px` uncompressed textures slipped into `.glb`. | Audit `asset-manifest.json` texture resolutions; ensure KTX2 compression ran and `LOW`/`MEDIUM` GPU tier caps pixelRatio & planar reflections. |
| **Sofa exploded animation clips or shows hollow undersides** | Agent 1 culled underside faces on cushions/armrests or exported wrong NLA frame range. | Log `CONTRACT_BLOCKER` referencing `3D_MOD_LivingRoomSet_SPEC.md` Section 4. |
| **Camera clips through floor/wall on room transition** | Direct linear tween used across floors instead of waypoint arc, or missing `TARGET_*` transform. | Verify `CAM_*`/`TARGET_*` in `glb_inspection_diff.json` and add threshold waypoint in `CameraRig.tsx`. |
