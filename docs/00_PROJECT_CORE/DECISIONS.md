# Architecture Decision Records (ADRs)
**Document Owner:** Project Lead  
**Consumers:** Agent 1 & Agent 2  
**Stage 0 Gate Status:** `ALL P0 ADRs LOCKED (2026-12-20)`  
**Rule:** Agents MUST NOT silently alter `LOCKED` decisions. Any future deviation requires a formal Change Impact Analysis and new ADR approval.

---

## Decision Status Legend
- `LOCKED`: Approved and binding on both agents.
- `PROPOSED`: Draft decision awaiting Human Lead sign-off.
- `SUPERSEDED`: Replaced by a newer ADR (kept for historical traceability).

---

## Locked Architectural Decisions

### ADR-000: Two-Agent Independent Architecture & SSOT Documentation Model
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** Separate production across **Agent 1 (Blender 3D Production via Blender MCP)** and **Agent 2 (3D Website Development via Three.js/TypeScript)** synchronized strictly via `contracts/*.json` and immutable versioned releases in `artifacts/blender_exports/vX.Y.Z/`.
- **Rationale:** Prevents role confusion, enforces real asset inspection over code assumptions, and minimizes LLM context drift.

### ADR-000B: Subject Concept & Visual Direction
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** Build the **Luxury Modern Villa — 3D Interactive Web Experience** featuring a twilight blue-hour architectural exterior, warm recessed linear LED coves, three levels (Ground, First, Terrace), five core PBR material families (Marble, Wood, Metal, Fabric, Glass), dark-luxury HUD palette, and modular furniture decomposition (exemplified by the 6-part Living Room Sofa breakdown).
- **Rationale:** Established by approved reference render and project concept board.

### ADR-001: Primary 3D Interaction & Navigation Strategy
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** **Guided Curated Spatial Tour** (smooth damped camera flights between authored `CAM_*` anchors + constrained local orbit controls + clickable 2D multi-level Floor Plan switcher + spatial hotspots). Free-roam WASD/collision walkthrough is excluded from v1.0.
- **Impact:** Eliminates wall-clipping bugs, guarantees mobile touch usability, and removes the need for Agent 1 to author watertight collision hulls (`COL_*`) for every furniture item.

### ADR-002: Asset Delivery & Post-Export Optimization Ownership
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** **Modular Chunked GLB Delivery** (`villa_exterior_shell.glb` loads first for fast Hero LCP; `villa_interior_ground.glb`, `villa_interior_first.glb`, and `villa_interior_terrace.glb` stream asynchronously in the background). Agent 1 exports clean, uncompressed glTF 2.0 `.glb` masters; a standardized shared `@gltf-transform` pipeline (Draco + KTX2) produces the web-optimized runtime assets verified before handoff.
- **Impact:** Keeps initial Hero payload ≤ 8 MB and VRAM within mobile Safari limits while preserving clean uncompressed master archives from Blender.

### ADR-003: Canonical Metric Scale Authority
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** Adopt the **Visual Proportions of the Exterior Hero Render** as canonical geometry authority (`24.0 m × 15.5 m` architectural footprint, 3.8 m Ground Floor height, 3.4 m First Floor height, 3.2 m Terrace Pavilion height), while displaying floor-plan labels cleanly without fabricating surveyed real-estate legal measurements.
- **Impact:** Gives Agent 1 unambiguous real-world metric coordinates matching the dramatic cantilevered silhouette and double-height glazing of the hero render.

### ADR-004: Frontend Tech Stack Lock
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** **React 19 + TypeScript (Strict) + Vite 6 + Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`) + Zustand + Tailwind CSS v4 + Vitest + Playwright**.
- **Impact:** Matches the Three.js rendering mandate and strict TypeScript preference while ensuring clean GPU disposal and fast static builds.

### ADR-005: Repository Topology
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** **Single Monorepo** hosting `docs/`, `contracts/`, `artifacts/`, `blender_src/` (Git LFS / ignored heavy caches), and `web/` (TypeScript frontend).
- **Impact:** Both Antigravity agents reference identical contracts and immutable versioned asset paths with zero cross-repo drift.

### ADR-006: Backend & Database Necessity
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:** **Zero Backend / Pure Static CDN Deployment** (`backendEnabled: false`). No database, authentication, or server API in v1.0. `docs/09_BACKEND_AND_DATABASE/` remains inactive per Documentation Rule 8.

### ADR-007: Carport Vehicles & Smart-Home Feature Scope
- **Status:** `LOCKED` (2026-12-20)
- **Locked Decision:**
  - **Vehicles:** Omit cars in `v1.0.0` (`stylizedUnbrandedVehicles: false`) to protect IP/licensing (Rule 2) and conserve triangle/VRAM budgets; showcase the architectural carport, glossy paving, and animated wood-slat garage door instead.
  - **Smart-Home & Interactive Animations:** Include **Day / Twilight lighting toggle**, **animated Garage Door (`ANIM_GarageDoor_Open`) & Sliding Glass Door (`ANIM_SlidingGlass_Open`)**, and **Interactive Sofa Exploded View (`ANIM_Sofa_ExplodeView`)** in v1.0.
