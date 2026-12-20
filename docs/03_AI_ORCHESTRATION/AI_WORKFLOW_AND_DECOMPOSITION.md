# AI Hierarchical Decomposition & Build Workflow
**Document Owner:** AI Workflow Architect  
**Consumers:** Agent 1 & Agent 2

---

## 1. Why Hierarchical Decomposition Is Mandatory
Requesting an AI agent via Blender MCP to generate an entire 150+ object architectural villa in a single session causes coordinate drift, overlapping geometry, naming collisions, and exhausted context windows. Every modeling and frontend build follows a **4-Level Hierarchy**:

```mermaid
flowchart TD
    L0[Level 0: Master Environment<br/>Luxury Modern Villa] --> L1A[Level 1: 3D Architectural Domains<br/>Shell / Pool / Interiors / Foliage / Lights]
    L0 --> L1B[Level 1: Web Application Layers<br/>3D Engine / Navigation HUD / Floor Plan / Inspectors]
    L1A --> L2A[Level 2: Registered 3D Modules<br/>3D_MOD_VillaShell ... 3D_MOD_LightingFixtures]
    L2A --> L3A[Level 3: Subcomponents<br/>e.g. Sofa -> Frame, Legs, Cushions, Armrests]
    L2A --> ASM[Level 4: Master Assembly & Baking<br/>3D_ASM_MasterVilla -> v1.0.0 GLB]
    ASM --> L1B
```

---

## 2. Topological Build Sequence (Derived from `contracts/component-registry.json`)

Agents MUST execute modules strictly in dependency order—never building a child module before its parent dependency is marked `VERIFIED`:

### Agent 1 Sequence
1. **Wave 1 (Structural Anchor):** `3D_MOD_VillaShell` (establishes exact metric grid, floor slabs, wall openings, roof cantilevers).
2. **Wave 2 (Site & Core Interiors — parallelizable after Shell):**
   - `3D_MOD_PoolAndTerrace`
   - `3D_MOD_LivingRoomSet` (includes decomposed 6-part Sofa assembly)
   - `3D_MOD_DiningAndKitchen`
   - `3D_MOD_MasterBedroom`
3. **Wave 3 (Exterior Detail & Furnishing):**
   - `3D_MOD_Landscaping` (anchored to Pool/Terrace planters & lot perimeter)
   - `3D_MOD_OutdoorLounge` (anchored to Pool Deck & Terrace slab)
4. **Wave 4 (Illumination Hardware):**
   - `3D_MOD_LightingFixtures` (LED cove strips fitted to Shell soffits, chandelier fitted to Living Room ceiling, uplights fitted to Pool planters).
5. **Wave 5 (Master Assembly, Baking & Export):**
   - `3D_ASM_MasterVilla` (verify clearances, bake Cycles UV2 lightmaps, author `CAM_*`/`TARGET_*`/`HOTSPOT_*`/`INT_*`/`ANIM_*`, export `v1.0.0`, render previews).

### Agent 2 Sequence
1. **Wave 1 (Scaffold & Contract Gate):** Project setup + `glb_inspection` test against `v1.0.0`.
2. **Wave 2 (3D Core):** `UI_CMP_3DViewportCanvas` + `UI_CMP_LoadingScreen` + Camera Rig.
3. **Wave 3 (Navigation Shell):** `UI_CMP_HeroOverlay` + `UI_CMP_NavigationHUD` + `UI_CMP_InteractiveFloorPlan`.
4. **Wave 4 (Deep Interactivity):** `UI_CMP_HotspotInspector` + `UI_CMP_ComponentShowcasePanel` (Exploded Sofa & Door Toggles).
5. **Wave 5 (Verification & Release):** Automated tests, real-browser visual parity, accessibility, and performance audits.
