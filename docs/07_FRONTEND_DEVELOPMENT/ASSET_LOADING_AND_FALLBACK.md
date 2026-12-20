# Asset Loading Strategy, Decoders & WebGL Fallback Spec
**Document Owner:** 3D Performance Architect  
**Consumer:** Agent 2

---

## 1. Staged Progressive Loading Pipeline
When `MODULAR_CHUNKED_GLB` (`ADR-002`) is active:
1. **Phase A — Blocking Critical Path (Hero Ready):**
   - Detect GPU tier (`gpuTierDetector.ts`). If `FALLBACK_STATIC`, bypass WebGL immediately and mount Static Gallery.
   - Fetch self-hosted Draco/KTX2 decoders (from `/decoders/`, never flaky third-party CDNs) + `twilight_bluehour_1k.hdr` + `villa_exterior_shell.glb` (≤ 8 MB).
   - Compile shaders (`gl.compile`), render first clean frame of `CAM_Exterior_Hero`, then dismiss `UI_CMP_LoadingScreen`.
2. **Phase B — Non-Blocking Background Streaming:**
   - Immediately after Hero mounts, stream `villa_interior_ground.glb`, `villa_interior_first.glb`, and `villa_interior_terrace.glb` sequentially in idle/background priority so interior rooms are warm in memory before the user clicks them.
   - If the user clicks `Living Room` while `villa_interior_ground.glb` is still downloading, prioritize that chunk immediately and display an inline pill spinner until ready.

---

## 2. GPU Tier Detection Matrix (`contracts/scene-configuration.json`)
| Tier | Detection Criteria | Pixel Ratio | Shadows | Planar Reflections | Bloom |
|---|---|---|---|---|---|
| `HIGH` | Dedicated desktop GPU or Apple Silicon (`M1+`), WebGL2, `MAX_TEXTURE_SIZE >= 8192` | Up to `2.0` | `2048px` | `512px` | On + SMAA |
| `MEDIUM` | Integrated desktop GPU / modern flagship mobile | Up to `1.5` | `1024px` | `256px` (pool only) | On |
| `LOW` | Older/budget mobile GPU or low memory hint (`deviceMemory <= 4`) | `1.0` | Off (baked only) | Off (HDRI only) | Off |
| `FALLBACK_STATIC` | No WebGL2 context, SwiftShader/llvmpipe software renderer (unless QA test flag), or unrecoverable `webglcontextlost` | N/A | N/A | N/A | N/A |

---

## 3. `webglcontextlost` & Network Failure Recovery
- Attach `webglcontextlost` listener calling `event.preventDefault()`, pausing the render loop, showing a subtle non-blocking "Restoring 3D Graphics..." toast, and recovering on `webglcontextrestored`.
- If context does not restore within `4 seconds` (or fails twice in one session), gracefully promote to the **Static Architectural Fallback Gallery** powered by Agent 1's `previews/*.png` renders—preserving all room tabs, floor plans, and architectural descriptions cleanly.
