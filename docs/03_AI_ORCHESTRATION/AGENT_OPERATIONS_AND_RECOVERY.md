# Agent Operations, Context Management & Error Recovery
**Document Owner:** AI Systems Architect  
**Consumers:** Agent 1 & Agent 2

---

## 1. Context Window Hygiene Protocol
To prevent context saturation and hallucination across long sessions:
1. **Targeted Loading:** Only read files required for the active Task ID (`AGENT.md` + Role Charter + `DECISIONS.md` + `TASK_TRACKER.md` + Active Module Spec + Relevant JSON Contract).
2. **Session State Checkpointing:** Whenever stopping mid-task or nearing context limits, append a concise checkpoint note inside `TASK_TRACKER.md` (or a local `SESSION_STATE.md` scratchpad) recording:
   - Active Task ID & exact substep completed.
   - Last verified file/checkpoint (e.g., `blender_src/villa_v004_living.blend` or git commit SHA).
   - Unresolved error messages or pending approvals.
   - Exact first command the next session must run.
3. **Zero Implicit Memory:** Never assume a previous session completed an unverified step; always inspect the filesystem, `.blend` outliner, or git status first.

---

## 2. Agent 1 Error Recovery Playbook (Blender MCP)

| Failure Scenario | Mandatory Recovery Procedure |
|---|---|
| **MCP Connection Drop / Timeout** | Do NOT blindly re-run mutating scripts (risks duplicate `.001` meshes). Reconnect MCP, inspect current Outliner object list, revert to last clean incremental `.blend` checkpoint, then re-execute idempotently. |
| **Boolean / Modifier Mesh Corruption** | Immediately discard corrupted mesh or reload pre-modifier `.blend` checkpoint. Simplify cutter topology, verify manifold geometry, apply transforms, retry. |
| **glTF Export Missing Textures / Black Materials** | Inspect material node tree; verify only Principled BSDF image inputs exist (no unbaked procedural Noise/ColorRamp nodes); verify color space (`sRGB` vs `Non-Color`); rebake and re-export. |
| **VRAM or Triangle Budget Exceeded** | Run mesh audit sorted by triangle count and texture resolution. Convert repeated foliage/furniture to linked instances (`Alt+D`), decimate non-hero silhouette meshes, downscale non-hero maps to 1K/2K, re-verify manifest. |

---

## 3. Agent 2 Error Recovery Playbook (3D Web Frontend)

| Failure Scenario | Mandatory Recovery Procedure |
|---|---|
| **GLB Missing Contracted Node / Camera / Clip** | Stop integration for that feature. Log a `CONTRACT_BLOCKER` ticket in `docs/06_ASSET_HANDOFF/ASSET_ISSUES.md` with exact expected vs. observed node dump. Do NOT hardcode fake placeholders. |
| **WebGL Visual Parity Drift (Too Dark / Blown-Out Bloom)** | Compare live screenshot side-by-side against `previews/CAM_*.png`. Adjust `toneMappingExposure`, `environmentIntensity`, or `luminanceThreshold` in `contracts/scene-configuration.json` and log calibration notes. |
| **`webglcontextlost` During Testing** | Inspect `renderer.info.memory` for undisposed textures/geometries; verify total decoded VRAM against `PERFORMANCE_AND_GPU_BUDGETS.md`; verify `HIGH` → `MEDIUM` → `LOW` downgrade thresholds. |
| **Playwright / Headless Browser WebGL Failure** | Ensure Chromium launches with hardware or SwiftShader WebGL flags (`--use-gl=angle`) for automated CI verification, and explicitly test real GPU rendering before production sign-off. |
