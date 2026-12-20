# Global Development & Coding Standards
**Document Owner:** Lead Architect  
**Consumers:** Agent 1 (Python/Blender Scripting) & Agent 2 (TypeScript/Frontend)

---

## 1. TypeScript Standards (Agent 2)
- **Strict Compiler Flags:** `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `exactOptionalPropertyTypes: true`.
- **No `any` Escape Hatches:** Use explicit interfaces derived from `contracts/schemas/*.json`. Narrow unknown values with runtime type guards or Zod/AJV validators.
- **Typed Three.js Extensions:** Never cast loaded GLTF nodes blindly. Implement a typed `resolveSceneNode<T extends THREE.Object3D>(root, name, expectedType)` helper that validates presence and logs structured errors in development mode.
- **Immutability & Purity:** Keep pure math/mapping utilities separated from React/R3F side effects so they are 100% unit-testable in Vitest.
- **Memory & Disposal Discipline:** Every dynamically created `BufferGeometry`, `Material`, `Texture`, or `WebGLRenderTarget` MUST be disposed in a React `useEffect` cleanup function.

---

## 2. Blender Python / MCP Standards (Agent 1)
- **Idempotency & Safety:** Before creating an object or material via MCP, check if an identifier with that exact name already exists to avoid Blender auto-generating `.001` duplicates.
- **Non-Destructive Checkpoints:** Save incremental `.blend` checkpoints (`blender_src/villa_v001_shell.blend`, `villa_v002_pool.blend`, etc.) prior to destructive boolean operations, modifier applications, UV unwrapping, or baking.
- **Transform Hygiene:** Always apply rotation and scale (`scale == (1.0, 1.0, 1.0)`) on static exportable meshes before export, verifying zero negative scales that invert face normals.
- **Zero Hardcoded Local Paths:** Store textures relative to the `.blend` file (`//textures/`) or pack explicitly before glTF export.

---

## 3. Global Cross-Domain Naming Conventions

| Domain | Pattern | Example |
|---|---|---|
| 3D Module Spec / ID | `3D_MOD_<PascalName>` | `3D_MOD_LivingRoomSet` |
| 3D Assembly Spec / ID | `3D_ASM_<PascalName>` | `3D_ASM_MasterVilla` |
| UI Component Spec / ID | `UI_CMP_<PascalName>` | `UI_CMP_InteractiveFloorPlan` |
| Blender Collection | `COL_<NN>_<PascalName>` | `COL_01_Architecture_Shell` |
| Blender Group / Empty | `GRP_<Domain>_<Name>` | `GRP_Living_SofaAssembly` |
| Blender Render Mesh | `MESH_<Domain>_<Name>` | `MESH_Sofa_SeatCushions` |
| Blender Raycast Proxy | `INT_<Domain>_<Name>` | `INT_Living_SofaMain` |
| Blender Hotspot Anchor | `HOTSPOT_<Domain>_<Name>` | `HOTSPOT_Living_SofaMain` |
| Blender Camera / Target | `CAM_<Zone>_<Name>` / `TARGET_<Zone>_<Name>` | `CAM_Interior_Living` / `TARGET_Interior_Living` |
| Blender NLA Animation | `ANIM_<Subject>_<Action>` | `ANIM_Sofa_ExplodeView` |
| Blender Material | `MAT_<Family>_<Variant>` | `MAT_Marble_CalacattaWhite` |
| TypeScript React Component | `PascalCase.tsx` | `InteractiveFloorPlan.tsx` |
| TypeScript Hook / Store | `useCamelCase.ts` | `useVillaSceneStore.ts` |
| Asset Release Folder | `vMAJOR.MINOR.PATCH` | `artifacts/blender_exports/v1.0.0/` |

---

## 4. Git & Documentation Synchronization Rules
- **Conventional Commits:** `docs(core): ...`, `3d(shell): ...`, `contract(mapping): ...`, `feat(hud): ...`, `fix(webgl): ...`, `qa(parity): ...`.
- **Atomic Sync Rule:** Pull requests or agent task commits that modify a Blender node, camera, token, or component MUST include the corresponding update to `contracts/*.json`, `TASK_TRACKER.md`, and `CHANGELOG.md` in the same changeset.
- **Forbidden Commits:** Never commit unoptimized raw 100MB+ `.blend` files or multi-gigabyte cache folders directly into the web frontend's `public/` directory.
