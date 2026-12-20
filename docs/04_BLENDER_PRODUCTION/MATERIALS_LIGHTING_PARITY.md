# Look-Dev, PBR Materials & Blender ↔ WebGL Parity Spec
**Document Owner:** Look-Dev & 3D Web Architect  
**Consumers:** Agent 1 (Authoring & Baking) & Agent 2 (Three.js Calibration)

---

## 1. The Parity Challenge
Blender Cycles renders with full path-traced global illumination and **AgX / Filmic** color management. Real-time Three.js runs rasterized PBR with **ACESFilmicToneMapping**, IBL HDRIs, and strict real-time light budgets. This document defines the exact shared look-dev contract so Agent 1's twilight villa looks virtually identical in Agent 2's browser viewport.

---

## 2. Canonical Material Registry (5 Core Families)

| Material ID | Family | Roughness | Metallic | Texture Maps (Max Res) | Special WebGL Notes |
|---|---|---|---|---|---|
| `MAT_Marble_CalacattaWhite` | Marble | `0.14–0.22` (mapped) | `0.0` | `2048` BaseColor (sRGB) + `2048` ORM (Linear) + `2048` Normal (+Y OpenGL) | Hero facade pier & kitchen island; crisp specular catch. |
| `MAT_Marble_TerraceGloss` | Marble | `0.08–0.18` (mapped) | `0.0` | `2048` BaseColor + `2048` ORM + `2048` Normal | Wet/polished reflective terrace; pairs with subtle planar reflection in Three.js (`HIGH`/`MEDIUM`). |
| `MAT_Wood_TeakSlats` | Wood | `0.42–0.55` | `0.0` | `2048` BaseColor + `1024` ORM + `1024` Normal | Roof soffits, terrace louvers, garage door. |
| `MAT_Wood_WalnutSatin` | Wood | `0.35–0.45` | `0.0` | `1024` BaseColor + `1024` ORM + `1024` Normal | Sofa frame/legs, dining table, interior millwork. |
| `MAT_Metal_AnodizedBronze` | Metal | `0.28–0.38` | `0.88` | Constant or `512` micro-roughness | Window mullions, fascia caps, stair stringers. |
| `MAT_Metal_BrushedBrass` | Metal | `0.22–0.30` | `0.95` | `1024` ORM + `1024` Normal | Living room chandelier & vertical facade sconce. |
| `MAT_Fabric_WarmLinen` | Fabric | `0.85–0.95` | `0.0` | `1024` BaseColor + `1024` ORM + `1024` Normal | Sofa cushions, armrests, bed textiles, loungers. |
| `MAT_Glass_ArchitecturalClear` | Glass | `0.04` | `0.0` | Constant PBR | `alphaMode: BLEND`, `opacity: 0.22`, crisp envMap fresnel (avoid heavy real-time multi-pass transmission on large wall panes to protect 60 FPS). |
| `MAT_Water_InfinityPool` | Water | `0.03` | `0.0` | `512` tileable ripple Normal map | Animated UV scroll + planar reflection in Three.js (`HIGH`/`MEDIUM`) or twilight HDRI mirror (`LOW`). |
| `MAT_Emissive_WarmLED_3000K` | Emissive | `1.0` | `0.0` | Emissive color `#FFBE73`, strength `2.4` | Unlit/emissive strips triggering Selective Bloom (`luminanceThreshold: 1.1`) in Three.js. |
| `MAT_Foliage_TropicalPalm` | Foliage | `0.48–0.65` | `0.0` | `1024` BaseColor + Alpha (`MASK`, cutoff `0.5`) + Normal | `doubleSided: true`, alpha-cutout (`MASK` not `BLEND`) to eliminate WebGL transparency sorting artifacts. |

---

## 3. Procedural Shader Baking Law
glTF 2.0 **drops** Blender procedural nodes (`Noise Texture`, `Voronoi`, `ColorRamp`, `MixRGB`, `Bump`, `Ambient Occlusion` node).
- Agent 1 MUST bake all procedural marble veining, wood grain, fabric weave, and bump details into standard image textures (`BaseColor`, `ORM`, `Normal` OpenGL `+Y`) plugged directly into a single **Principled BSDF** node before export.

---

## 4. Twilight Lighting & Baked Lightmap Strategy
Do NOT attempt to export 40+ point/area lights into Three.js. Instead:
1. **In Blender (Baking Pass):** Place warm `2800K–3000K` interior area/spot lights and recessed cove area lights. Bake **Indirect Diffuse + Ambient Occlusion** via Cycles (`128–256` samples + OpenImageDenoise) into compressed 2K `UV2` lightmap atlases for static architecture (`COL_01`, `COL_05`).
2. **In Blender (Export Pass):** Strip temporary baking lights (inside `COL_00_Working_NoExport`). Keep physical emissive strip meshes (`MAT_Emissive_WarmLED_3000K`) intact.
3. **In Three.js (Runtime Pass):** Combine the twilight blue-hour HDRI (`twilight_bluehour_1k.hdr`, intensity `0.45`), baked `UV2` lightmaps, 1 soft directional moon/sky key light (`#8CA6D9`), 1–2 subtle interior accent point lights (non-shadow-casting), planar pool reflections, and Selective Bloom (`luminanceThreshold: 1.1`) so every LED cove glows naturally like the reference hero render.

---

## 5. Texture & VRAM Budget
- **Max Resolution Caps:** `2048×2048` max for hero marble, lightmap atlases, and HDRI; `1024×1024` for wood, fabric, foliage, brass; `512×512` for water ripples and subtle accents. Reserve `4096` ONLY if explicitly approved by ADR (not recommended for mobile Safari stability).
- **Channel Packing:** Pack AO (R), Roughness (G), Metallic (B) into single ORM textures wherever possible.
- **Compression:** Final web runtime textures transcoded to **KTX2 (ETC1S for albedo/lightmaps, UASTC for normals)** via `@gltf-transform`.
