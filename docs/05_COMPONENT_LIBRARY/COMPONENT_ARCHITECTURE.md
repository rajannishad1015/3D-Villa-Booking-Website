# Component Library Architecture (`3D_MOD_*` vs `UI_CMP_*`)
**Document Owner:** Systems Architect  
**Master Registry (SSOT):** `contracts/component-registry.json`

---

## 1. Strict Dual-Namespace Policy
To eliminate ambiguity between Blender 3D objects and React/Three.js UI components, all specifications live inside two isolated domains:
1. **3D Modules & Assemblies (`generated/3d_modules/`):**
   - Prefixes: `3D_MOD_<Name>_SPEC.md` and `3D_ASM_<Name>_SPEC.md`.
   - Owner: **Agent 1 (Blender 3D Production Agent)**.
   - Templates: `templates/3D_MODULE_SPEC_TEMPLATE.md`, `templates/3D_ASSEMBLY_SPEC_TEMPLATE.md`.
2. **Website UI & 3D Viewport Components (`generated/ui_components/`):**
   - Prefix: `UI_CMP_<Name>_SPEC.md`.
   - Owner: **Agent 2 (3D Website Development Agent)**.
   - Template: `templates/UI_COMPONENT_SPEC_TEMPLATE.md` (17-point specification).

---

## 2. Four Scaling Guardrails
1. **Registry-First Law:** No file may be added under `generated/` until registered with ID, priority, owner, and `dependsOn` inside `contracts/component-registry.json`.
2. **Granularity Gate:** Create dedicated specs only for meaningful modular assemblies (3D) or distinct layout/interaction/camera modules (UI). Do NOT generate separate Markdown files for atomic primitives (single bolts, cushions, individual buttons, badges)—document subcomponents inside their parent module spec (as demonstrated by the 6-part Sofa inside `3D_MOD_LivingRoomSet_SPEC.md`).
3. **Topological Execution Order:** Agents execute modules strictly in `dependsOn` order from `contracts/component-registry.json`.
4. **Shared QA Verification:** Every completed module or UI component must pass `templates/COMPONENT_QA_TEMPLATE.md` before transitioning to `VERIFIED`.
