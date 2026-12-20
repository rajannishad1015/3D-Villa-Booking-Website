# Cross-Agent Asset Defect Ledger (`ASSET_ISSUES.md`)
**Document Owner:** Agent 2 (Reporter) & Agent 1 (Resolver)

---

## 1. Severity Classification Rules
- **`CONTRACT_BLOCKER` (Bounce to Agent 1 immediately):** Missing/misnamed node, camera, hotspot, or animation clip; inverted normals; broken UVs; unbaked procedural shader rendering black/white; door/sofa clipping during animation; triangle/VRAM budget overrun. Agent 2 pauses affected integration and waits for Agent 1 patch version (`vX.Y.Z+1`).
- **`VISUAL_DEFECT` (Schedule Agent 1 Patch):** Lightmap seam artifact, floating small prop, suboptimal preview framing.
- **`RUNTIME_CALIBRATION` (Handled by Agent 2):** Exposure/bloom threshold tweak, shadow bias tuning, camera damping calibration (documented in `contracts/scene-configuration.json` — no Blender patch required).

---

## 2. Ticket Template
```markdown
### ISS-001: [Concise Title]
- **Status:** `OPEN | IN_PROGRESS | FIXED_PENDING_REVERIFY | CLOSED`
- **Severity:** `CONTRACT_BLOCKER | VISUAL_DEFECT | RUNTIME_CALIBRATION`
- **Asset Version Found In:** `v1.0.0`
- **Affected Node / Material / Clip:** `MESH_...` / `ANIM_...`
- **Expected Behavior (Contract Ref):** [Exact expectation]
- **Observed Behavior (Evidence):** [Exact error output / browser screenshot path]
- **Assigned Agent:** Agent 1
- **Resolved In Asset Version:** `v1.0.1`
- **Verification Evidence:** [Diff output & screenshot confirming fix]
```

---

## 3. Active Issues
*No active issues logged yet (awaiting `v1.0.0` release).*
