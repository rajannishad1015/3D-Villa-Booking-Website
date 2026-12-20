# Changelog
All notable documentation, 3D asset release, and web application changes are documented in this file following [Keep a Changelog](https://keepachangelog.com/) and Semantic Versioning.

---

## [1.0.0] - 2026-12-20 — Stage 0 Architecture Lock (Execution Ready)
### Changed
- Locked `ADR-001` through `ADR-007` in `docs/00_PROJECT_CORE/DECISIONS.md` (Guided Curated Tour, Modular Chunked GLB Delivery, Hero Visual Proportions Metric Scale, React 19 + TypeScript + Vite + Three.js/R3F Stack, Single Monorepo, Zero Backend, Vehicles Omitted in v1.0).
- Synced locked modes into `contracts/project-config.json` (`phase: STAGE_1_MCP_DISCOVERY`, `documentationVersion: 1.0.0`).
- Marked Stage 0 tasks (`T-001`, `T-002`) as `VERIFIED` and unlocked `T-010` (Agent 1 Live Blender MCP Discovery) and `T-040` (Agent 2 Frontend Scaffold) as `READY_TO_START` in `TASK_TRACKER.md`.

---

## [0.1.0] - 2026-12-20 — Architecture & Documentation Baseline
### Added
- Established unified Zero-Duplication Multi-Agent Documentation Architecture (`README.md`, `AGENT.md`, `contracts/`, `artifacts/`, `docs/00_`–`11_`).
- Authored 6 machine-readable JSON contracts + 6 JSON Schemas in `contracts/` (`project-config`, `design-tokens`, `component-registry`, `object-mapping`, `scene-configuration`, `mcp-capabilities`, plus `asset-manifest.schema.json`).
- Defined the **Luxury Modern Villa — 3D Interactive Web Experience** concept across governance, design system, Blender production, look-dev parity, asset handoff, frontend 3D engine, QA, and operations specifications.
- Generated 9 detailed 3D Module & Master Assembly specs (`3D_MOD_*` / `3D_ASM_MasterVilla`) including the decomposed 6-part Living Room Sofa assembly.
- Generated 7 complete 17-section UI Component specs (`UI_CMP_*`) covering 3D Viewport, Preloader, Hero Overlay, Navigation HUD, Multi-Level 2D Floor Plan, Hotspot Inspector, and Modular Component Showcase.
- Configured `docs/09_BACKEND_AND_DATABASE/CONDITIONAL_STATUS.md` as inactive (`backendEnabled: false`) per Rule 8.
