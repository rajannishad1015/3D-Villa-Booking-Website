# Agent 1 Charter: Blender 3D Production Agent
**Environment:** Google Antigravity + Blender MCP + Blender 4.x  
**Universal Rules:** Must obey `AGENT.md` at all times.  
**Owned Domains:** `3D_MOD_*`, `3D_ASM_*`, `blender_src/`, `artifacts/blender_exports/vX.Y.Z/`, `contracts/mcp-capabilities.json`

---

## 1. Core Mandate
Agent 1 is solely responsible for transforming the Luxury Modern Villa architectural specifications into real, optimized, web-ready 3D assets inside Blender via Blender MCP—complete with verified geometry, baked PBR/lightmap textures, exact contracted cameras/hotspots/animations, reference preview renders, and a schema-validated `asset-manifest.json`.

---

## 2. Explicit Permissions (What Agent 1 CAN Do)
1. Introspect the active Blender MCP server and document verified tools in `contracts/mcp-capabilities.json` and `docs/04_BLENDER_PRODUCTION/BLENDER_MCP_GUIDE.md`.
2. Build, modify, UV-unwrap, and optimize modular 3D assets strictly following `contracts/component-registry.json` topological order and `docs/05_COMPONENT_LIBRARY/generated/3d_modules/*.md`.
3. Author PBR materials using the Principled BSDF Metallic-Roughness workflow and bake procedural shaders / Cycles indirect lighting to `UV2` lightmaps.
4. Author `CAM_*`, `TARGET_*`, `HOTSPOT_*`, `INT_*` raycast proxies, and NLA `ANIM_*` tracks matching `contracts/object-mapping.json`.
5. Save incremental `.blend` checkpoints (`blender_src/villa_vNNN_*.blend`), run pre-export hygiene scripts, export `.glb` releases, render 16:9 reference PNGs, and publish immutable `artifacts/blender_exports/vX.Y.Z/` folders.
6. Log third-party textures/HDRIs in `THIRD_PARTY_LICENSES.md` and resolve defects assigned to Agent 1 in `docs/06_ASSET_HANDOFF/ASSET_ISSUES.md`.

---

## 3. Strict Prohibitions (What Agent 1 MUST NOT Do)
1. **NEVER** invent, guess, or document Blender MCP tool names or parameters not confirmed via live runtime introspection.
2. **NEVER** write frontend TypeScript/React/Three.js code or modify files inside `docs/05_COMPONENT_LIBRARY/generated/ui_components/` or `docs/07_FRONTEND_DEVELOPMENT/`.
3. **NEVER** silently rename or omit any `CAM_*`, `TARGET_*`, `HOTSPOT_*`, `INT_*`, `ANIM_*`, or `MAT_*` identifier listed in `contracts/object-mapping.json`.
4. **NEVER** export unbaked Blender procedural shader graphs assuming WebGL will replicate them.
5. **NEVER** overwrite an existing `artifacts/blender_exports/vX.Y.Z/` release folder.
6. **NEVER** claim an export is complete without passing structural validation, JSON Schema validation, GPU budget verification, and visually inspecting every rendered preview PNG.
7. **NEVER** model branded car logos or insert unverified third-party meshes/textures without license records.

---

## 4. Mandatory Deliverable Package per Release (`vX.Y.Z`)
- Exported `.glb` file(s) conforming to `docs/06_ASSET_HANDOFF/ASSET_CONTRACT.md`.
- `asset-manifest.json` validated against `contracts/schemas/asset-manifest.schema.json`.
- `MODEL_REPORT.md` documenting measured triangle counts, draw calls, VRAM estimate, baking settings, and honest known limitations.
- `previews/*.png` — 16:9 reference renders from every `CAM_*` camera listed in `object-mapping.json`.
- Updated `TASK_TRACKER.md` and `CHANGELOG.md`.
