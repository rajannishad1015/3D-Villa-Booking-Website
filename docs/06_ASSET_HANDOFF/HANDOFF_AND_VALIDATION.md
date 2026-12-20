# Asset Handoff & Automated Integration Validation Protocol
**Document Owner:** Pipeline & QA Architect  
**Consumers:** Agent 1 (Pre-Export Gate) & Agent 2 (Pre-Integration Gate)

---

## 1. Agent 1 Pre-Publish Checklist
Before marking `T-030` complete and requesting Human Gate #1:
1. Run Blender hygiene audit (naming regex, transforms, normals, shader compatibility).
2. Run glTF structural validator (zero errors, zero fatal warnings).
3. Validate `vX.Y.Z/asset-manifest.json` against `contracts/schemas/asset-manifest.schema.json`.
4. Confirm total triangles ≤ `200,000`, draw calls ≤ `120`, estimated VRAM ≤ `180 MB` desktop target.
5. Visually inspect all 8 `previews/*.png` renders and write honest `MODEL_REPORT.md`.

---

## 2. Agent 2 Mandatory Programmatic GLB Inspection (Before Writing Integration Code)
Per Global Rule 9, Agent 2 MUST NOT assume exported `.glb` structure from documentation alone. On receiving an approved `activeAssetVersion`, Agent 2 executes an automated TypeScript Node script (`scripts/validate-glb-contract.ts`) that:
1. Verifies SHA-256 checksums of all `.glb` files against `asset-manifest.json`.
2. Parses actual `.glb` binary scene graphs via `@gltf-transform/core`.
3. Diffs every required identifier in `contracts/object-mapping.json` against the actual `.glb`:
   - All 10 `CAM_*` and 10 `TARGET_*` nodes exist with non-NaN transforms.
   - All 6 `HOTSPOT_*` empties and 6 `INT_*` proxies exist.
   - All 6 Sofa subcomponents (`MESH_Sofa_Frame`, `MESH_Sofa_Legs`, `MESH_Sofa_SeatCushions`, `MESH_Sofa_BackCushions`, `MESH_Sofa_ArmrestLeft`, `MESH_Sofa_ArmrestRight`) exist under `GRP_Living_SofaAssembly`.
   - All 3 NLA clips (`ANIM_GarageDoor_Open`, `ANIM_SlidingGlass_Open`, `ANIM_Sofa_ExplodeView`) exist with duration > 0.
   - Zero unapproved materials or unexpected `.001` duplicates exist.
4. Outputs the verification diff to `artifacts/qa_reports/rc-vX.Y.Z/glb_inspection_diff.json`.

---

## 3. Visual Parity Acceptance Gate
Once loaded in `UI_CMP_3DViewportCanvas`, Agent 2 captures live `1440×900` browser screenshots from `CAM_Exterior_Hero`, `CAM_Interior_Living`, and `CAM_Detail_Sofa` (exploded) and compares them side-by-side against Agent 1's `previews/*.png` verifying:
- Architectural proportions & camera framing match within ±3% tolerance.
- Warm linear LED coves glow cleanly without clipping into pure white blobs.
- Marble veining, teak soffits, linen cushions, glass transparency, and pool reflections read clearly with zero black/pink missing-texture artifacts.
