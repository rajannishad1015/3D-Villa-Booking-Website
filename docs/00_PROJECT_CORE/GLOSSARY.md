# Project Glossary (Blender ↔ glTF ↔ WebGL / Three.js)
**Document Owner:** Lead Architect  
**Consumers:** Agent 1 & Agent 2

Shared vocabulary preventing cross-agent terminology confusion.

| Term | Blender Meaning (Agent 1) | Web / Three.js Meaning (Agent 2) | Project Convention |
|---|---|---|---|
| **3D Module (`3D_MOD_*`)** | A self-contained architectural or furniture sub-assembly (e.g., Living Room Set) modeled to spec. | A logical node subtree or chunked `.glb` loaded into the scene graph. | Owned exclusively by Agent 1. |
| **UI Component (`UI_CMP_*`)** | Not authored in Blender (Agent 1 only provides referenced anchors/renders). | A React/TypeScript UI or 3D viewport module (e.g., `UI_CMP_InteractiveFloorPlan`). | Owned exclusively by Agent 2. |
| **Collection (`COL_*`)** | Organizational folder in the Blender Outliner grouping objects. | Not preserved identically in glTF unless represented by parent `GRP_*` empties. | Always parent exportable objects under `GRP_*` nodes. |
| **Empty (`HOTSPOT_*` / `TARGET_*`)** | Transform-only null object with no mesh geometry. | Lightweight `THREE.Object3D` node providing exact world-space `(x, y, z)` coordinates. | Never hardcode coordinates in JS; read Empty positions at runtime. |
| **Coordinate System** | Right-handed, **Z-Up**, meters. | Right-handed, **Y-Up**, meters (glTF 2.0 standard). | Agent 1 exports with `+Y Up` enabled; Agent 2 verifies forward orientation. |
| **Draw Call** | Not directly visible in Outliner; driven by object × material count. | Single GPU render command per mesh primitive/material pair. | Keep total scene draw calls ≤ 120 via instancing & material sharing. |
| **GPU Instancing** | Linked duplicates (`Alt+D`) sharing identical Mesh Data blocks. | `THREE.InstancedMesh` drawing N copies in 1 draw call. | Mandatory for palms, dining chairs, uplights, and railing posts. |
| **Lightmap (`UV2`)** | Cycles-baked indirect diffuse + AO irradiance texture mapped to a second non-overlapping UV set. | `material.lightMap` consuming `uv1`/`uv2` in Three.js (`lightMapIntensity`). | Primary mechanism for realistic warm interior glow at 60 FPS. |
| **NLA Track (`ANIM_*`)** | Non-Linear Animation strip storing a named keyframe Action for glTF export. | Named `THREE.AnimationClip` played by `THREE.AnimationMixer`. | Every interactive animation must be pushed to an NLA track. |
| **ORM Texture** | Channel-packed linear image: **R**=Occlusion, **G**=Roughness, **B**=Metallic. | Native glTF 2.0 `aoMap` + `roughnessMap` + `metalnessMap` sharing one GPU texture sample. | Preferred texture packing format to cut VRAM usage by ~66%. |
| **Planar Reflection** | Mirror reflection computed by Cycles raytracing. | Secondary offscreen render-target camera mirroring the water/terrace plane (`MeshReflectorMaterial`). | Capped at 512px on `HIGH` tier, 256px on `MEDIUM`, disabled on `LOW`. |
| **Raycast Proxy (`INT_*`)** | Invisible low-poly bounding box/hull parented to a detailed visual mesh. | Mesh tested by `THREE.Raycaster` on pointer hover/click for fast, accurate hit detection. | Prevents expensive per-triangle raycasting on high-poly furniture/foliage. |
| **Tone Mapping Parity** | Blender renders using **AgX** or **Filmic** view transform. | Three.js renders using **ACESFilmicToneMapping**. | Calibrate WebGL exposure & bloom against Agent 1 preview PNGs. |
| **VRAM Budget** | Total uncompressed GPU memory consumed by decoded textures + vertex buffers (often 4–8× larger than disk `.glb` size). | Browser WebGL memory footprint; exceeding limits triggers `webglcontextlost` on mobile Safari. | Hard cap ≤ 180 MB Desktop / ≤ 90 MB Mobile (`PERFORMANCE_AND_GPU_BUDGETS.md`). |
