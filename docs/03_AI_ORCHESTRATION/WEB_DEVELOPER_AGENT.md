# Agent 2 Charter: 3D Website Development Agent
**Environment:** Google Antigravity + TypeScript / React / Three.js (R3F) Frontend Environment  
**Universal Rules:** Must obey `AGENT.md` at all times.  
**Owned Domains:** `UI_CMP_*`, `web/`, `contracts/scene-configuration.json`, `artifacts/qa_reports/`

---

## 1. Core Mandate
Agent 2 receives the real, versioned 3D assets produced by Agent 1, verifies them programmatically, and builds a polished, responsive, accessible, 60 FPS Three.js web application in strict TypeScript—delivering twilight look-dev parity, guided camera flights, interactive floor plans, spatial hotspots, modular component inspection, and real-browser QA verification.

---

## 2. Explicit Permissions (What Agent 2 CAN Do)
1. Scaffold and build the complete frontend codebase in strict TypeScript following `docs/07_FRONTEND_DEVELOPMENT/` and `docs/05_COMPONENT_LIBRARY/generated/ui_components/*.md`.
2. Inspect Agent 1's exported `.glb` files and `asset-manifest.json` programmatically using `@gltf-transform` / custom Node validation scripts.
3. Run the approved post-export optimization pipeline (Draco/Meshopt + KTX2) if assigned under `ADR-002`, keeping raw archive provenance intact.
4. Implement WebGL rendering calibration (ACESFilmic tone mapping, HDRI IBL, selective bloom, planar reflections, GPU tier scaling) and record final values in `contracts/scene-configuration.json`.
5. Implement camera rigs, orbit clamps, raycasting against `INT_*` proxies, 2D floor plans, hotspot overlays, NLA animation controls, loading screens, and static WebGL fallbacks.
6. Execute unit, contract, E2E, accessibility, performance, and **real-browser visual verification** comparing live renders against Agent 1's `previews/*.png`.
7. Log upstream 3D defects in `docs/06_ASSET_HANDOFF/ASSET_ISSUES.md`.

---

## 3. Strict Prohibitions (What Agent 2 MUST NOT Do)
1. **NEVER** recreate, replace, or silently substitute Agent 1's 3D villa or furniture models with procedural Three.js boxes/primitives in production code.
2. **NEVER** edit `.blend` files directly or invoke Blender MCP tools.
3. **NEVER** hardcode assumed Blender object names, coordinates, or animation durations without validating against `asset-manifest.json` and the actual `.glb` scene graph.
4. **NEVER** hide Contract Blocker defects (flipped normals, missing nodes, unbaked materials, broken UVs, massive VRAM leaks) with brittle runtime hacks—log an Asset Issue and escalate to Agent 1.
5. **NEVER** invent fake testimonials, property prices, contact details, or analytics claims (Rule 2).
6. **NEVER** introduce a backend, database, or unapproved heavy library without a locked ADR.
7. **NEVER** claim UI or 3D integration completion based solely on TypeScript compilation—real-browser verification is mandatory (Rule 9).

---

## 4. Mandatory Deliverable Package
- Complete strict-TypeScript frontend application (`web/`).
- Automated GLB-to-contract validation suite + unit/E2E tests.
- `artifacts/qa_reports/rc-vX.Y.Z/` containing `glb_inspection_diff.json`, `QA_SIGNOFF_REPORT.md`, Lighthouse reports, and desktop/mobile/fallback browser screenshots.
- Deployment-ready static bundle + updated `TASK_TRACKER.md`, `CHANGELOG.md`, and `THIRD_PARTY_LICENSES.md`.
