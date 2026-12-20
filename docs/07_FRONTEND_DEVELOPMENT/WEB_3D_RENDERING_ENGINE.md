# Web 3D Rendering Engine & Look-Dev Calibration Spec
**Document Owner:** 3D Web Graphics Architect  
**Consumer:** Agent 2  
**Configuration Contract:** `contracts/scene-configuration.json`  
**Upstream Look-Dev Reference:** `docs/04_BLENDER_PRODUCTION/MATERIALS_LIGHTING_PARITY.md`

---

## 1. Renderer Configuration
- **Tone Mapping:** `THREE.ACESFilmicToneMapping` (exposure `1.05` twilight / `1.15` daylight).
- **Color Space:** `THREE.SRGBColorSpace` output; all linear ORM/normal maps verified as `THREE.NoColorSpace`.
- **Pixel Ratio (`dpr`):** Dynamically clamped by detected GPU tier (`HIGH: [1, 2]`, `MEDIUM: [1, 1.5]`, `LOW: [1, 1]`).
- **Antialiasing:** Native MSAA when post-processing is off (`LOW`), or SMAA inside `EffectComposer` on `HIGH` tier (avoid double MSAA+postprocessing overhead).

---

## 2. Twilight vs. Daylight Lighting Parity
1. **Image-Based Lighting (IBL):** Pre-filtered PMREM twilight HDRI (`twilight_bluehour_1k.hdr`, intensity `0.45`) and coastal daylight HDRI (`clear_coastal_day_1k.hdr`, intensity `0.95`).
2. **Baked Lightmaps (`UV2`):** Bind Agent 1's `UV2` lightmaps on static architecture meshes with `lightMapIntensity` calibrated (`1.0` twilight, `0.35` daylight) so warm interior illumination glows effortlessly at 60 FPS with zero extra real-time lights.
3. **Dynamic Key Light:** Single directional moon/sun key light (`castShadow` enabled ONLY on `HIGH` `2048px` and `MEDIUM` `1024px`, disabled on `LOW` where baked AO/lightmaps carry shading). Fit orthographic shadow frustum tightly around the `24m × 15.5m` villa envelope with tuned `shadow.bias` (`-0.0004`) and `shadow.normalBias` (`0.02`) to prevent shadow acne on marble slabs.
4. **LED Cove Selective Bloom:** Keep `MAT_Emissive_WarmLED_3000K` `toneMapped: false` with emissive intensity `2.4` (twilight) / `0.6` (daylight). Configure `@react-three/postprocessing` `<Bloom mipmapBlur luminanceThreshold={1.1} luminanceSmoothing={0.25} intensity={1.15} />` so ONLY the warm linear coves, chandelier filaments, and uplights bloom softly without washing out white Calacatta marble.

---

## 3. Infinity Pool & Glossy Terrace Reflections
- **`HIGH` Tier:** Attach planar reflection (`MeshReflectorMaterial`, resolution `512`, `mixBlur: 0.35`, `mirror: 0.72`) to `MESH_Pool_WaterPlane` with gentle animated ripple normal map; subtle glossy reflection (`mirror: 0.28`, `mixBlur: 0.7`) on `MESH_Ext_TerraceDeckGloss`.
- **`MEDIUM` Tier:** Planar reflection capped at `256` resolution on pool water only; terrace uses crisp HDRI envMap specular.
- **`LOW` Tier:** Zero planar render targets; both pool and terrace rely on fast PMREM HDRI reflection + normal map shimmer.

---

## 4. Strict GPU Memory Disposal Policy
Every dynamically loaded GLTF scene, `WebGLRenderTarget`, `PMREMGenerator` environment texture, geometry, and material MUST be recursively traversed and `.dispose()`d on unmount or asset version switch. Verify via `renderer.info.memory` (`geometries`, `textures`) returning cleanly to baseline.
