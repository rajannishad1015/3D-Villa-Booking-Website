# Master Project Plan & Risk Register
**Document Owner:** Project Lead  
**Upstream Dependency:** `docs/00_PROJECT_CORE/PRD.md`  
**Tracking Ledger:** `docs/00_PROJECT_CORE/TASK_TRACKER.md`

---

## 1. Execution Phases & Dependency Gates

```mermaid
flowchart LR
    P0[Stage 0: Lock ADRs & Setup] --> P1[Stage 1: Live Blender MCP Discovery]
    P1 --> P2[Stage 2: Modular 3D Modeling & Baking]
    P2 --> G1{Human Gate 1: Preview & Budget Sign-Off}
    G1 -->|Approved| P3[Stage 3: Frontend Core & 3D Engine]
    G1 -->|Defects| P2
    P3 --> P4[Stage 4: UI HUD, Floor Plan & Hotspots]
    P4 --> P5[Stage 5: Browser QA, Parity & Release]
    P5 --> G2{Human Gate 2: Production Sign-Off}
```

### Stage 0 — Governance & Decision Lock (`COMPLETED — LOCKED 2026-12-20`)
- Review and lock `ADR-001` through `ADR-007` in `docs/00_PROJECT_CORE/DECISIONS.md`.
- Update `contracts/project-config.json` with locked modes (delivery strategy, scale authority, vehicle policy, tech stack).
- **Exit Gate:** Zero `PROPOSED` blockers remain on P0 ADRs.

### Stage 1 — Live Blender MCP Discovery (Agent 1)
- Agent 1 introspects the live Antigravity + Blender MCP server.
- Populates `contracts/mcp-capabilities.json` and updates `docs/04_BLENDER_PRODUCTION/BLENDER_MCP_GUIDE.md` with verified tool signatures and limitations.
- **Exit Gate:** `contracts/mcp-capabilities.json` status changed to `VERIFIED_RUNTIME`.

### Stage 2 — Modular 3D Production, Assembly & Export (Agent 1)
- Build modules strictly in topological order from `contracts/component-registry.json`:
  1. `3D_MOD_VillaShell`
  2. `3D_MOD_PoolAndTerrace` + `3D_MOD_LivingRoomSet` + `3D_MOD_DiningAndKitchen` + `3D_MOD_MasterBedroom`
  3. `3D_MOD_Landscaping` + `3D_MOD_OutdoorLounge`
  4. `3D_MOD_LightingFixtures`
  5. `3D_ASM_MasterVilla` (integration, Cycles lightmap baking, camera/hotspot placement, NLA clips, glTF export, preview renders).
- Publish immutable release `artifacts/blender_exports/v1.0.0/`.
- **Human Approval Gate #1:** Human reviews `v1.0.0/previews/*.png` and `MODEL_REPORT.md` against the twilight villa creative direction and GPU budgets.

### Stage 3 — Asset Validation & Core 3D Web Engine (Agent 2)
- Scaffold TypeScript + React + Three.js/R3F project per `FRONTEND_ARCHITECTURE.md`.
- Execute automated GLB inspection validating every node, camera, hotspot, and animation clip against `v1.0.0/asset-manifest.json` and `contracts/object-mapping.json`.
- Build `UI_CMP_3DViewportCanvas` and `UI_CMP_LoadingScreen` with ACESFilmic tone mapping, twilight HDRI, selective bloom for warm LED coves, planar pool reflections, and GPU tier fallback.

### Stage 4 — Interactive UX, Floor Plans & Modular Inspector (Agent 2)
- Build `UI_CMP_HeroOverlay`, `UI_CMP_NavigationHUD`, `UI_CMP_InteractiveFloorPlan`, `UI_CMP_HotspotInspector`, and `UI_CMP_ComponentShowcasePanel` (including the exploded Sofa view).
- Bind scroll/camera choreography, raycasting proxies (`INT_*`), and NLA animations (`ANIM_*`).

### Stage 5 — Real-Browser QA, Parity Audit & Deployment (Agent 2)
- Run automated tests (unit, contract, E2E) and real-browser verification across desktop (1440px) and mobile (390px).
- Compare browser renders side-by-side against Agent 1's `previews/` PNGs.
- Audit Core Web Vitals, VRAM/FPS across GPU tiers, WCAG AA contrast, keyboard navigation, and WebGL-disabled fallback.
- **Human Approval Gate #2:** Approve `artifacts/qa_reports/rc-v1.0.0/` for production deployment.

---

## 2. Project Risk Register

| Risk ID | Risk Description | Impact | Likelihood | Mitigation Strategy | Owner |
|---|---|---|---|---|---|
| `RSK-01` | **VRAM & Draw-Call Explosion:** ~150+ villa objects + 4K textures crash mobile Safari / low-end GPUs. | Critical | High | Enforce modular chunked GLB or strict GPU instancing, KTX2 texture compression, max 2K tileable PBR maps, and hard caps in `PERFORMANCE_AND_GPU_BUDGETS.md`. | Agent 1 & Agent 2 |
| `RSK-02` | **Blender ↔ WebGL Look-Dev Mismatch:** AgX twilight renders look flat, dark, or over-bloomed in Three.js. | High | High | Bake interior global illumination into `UV2` lightmaps, use emissive strips + selective bloom (`luminanceThreshold: 1.1`), match HDRI + ACESFilmic exposure against reference PNGs. | Agent 1 & Agent 2 |
| `RSK-03` | **Scale Discrepancy:** Exterior visual proportions (~5,500 sq.ft) conflict with concept board floor plan totals (3,000 sq.ft). | High | Medium | Lock single canonical metric footprint in `ADR-003` before Agent 1 models a single wall. | Project Lead |
| `RSK-04` | **Blender MCP Script Failure / Scene Corruption:** Partial MCP tool execution corrupts `.blend` file. | High | Medium | Mandatory incremental `.blend` checkpoints before every module merge, modifier apply, bake, or export. | Agent 1 |
| `RSK-05` | **Mobile Touch / Scroll Trap:** Orbit controls hijack vertical touch gestures or clip camera inside walls. | Medium | High | Strict polar/azimuth/distance clamps per zone in `object-mapping.json` and gated touch arbitration in `CAMERA_AND_SCROLL_SYSTEM.md`. | Agent 2 |
| `RSK-06` | **Unverified / Branded Assets:** Accidental use of branded car logos or unlicensed textures/HDRIs. | Medium | Low | Default `stylizedUnbrandedVehicles: false` in v1; mandatory license logging in `THIRD_PARTY_LICENSES.md`. | Both Agents |

---

## 3. Change Management Protocol
1. **Minor Non-Breaking Adjustments** (e.g., tweak bloom intensity, adjust padding token): Agent documents the change in `CHANGELOG.md` and relevant spec; no approval pause needed.
2. **Contract or Scope Changes** (e.g., renaming a Blender node, adding a floor/room, enabling a backend, exceeding GPU budget):
   - Agent MUST pause affected work.
   - Author a Change Impact entry in `docs/03_AI_ORCHESTRATION/AGENT_HANDOFF_AND_APPROVAL.md` format.
   - Log a new ADR in `docs/00_PROJECT_CORE/DECISIONS.md` and wait for Human Lead sign-off before proceeding.
