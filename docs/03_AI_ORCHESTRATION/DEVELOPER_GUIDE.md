# Human Operator Guide (Google Antigravity + Blender MCP)
**Document Owner:** Project Lead  
**Audience:** Human Architect orchestrating Agent 1 and Agent 2

---

## 1. How to Operate the Two-Agent Pipeline Effectively
1. **Separate Agent Sessions Cleanly:** Run **Agent 1** in a session/workspace with Blender MCP enabled and prompt it to boot via `AGENT.md` + `BLENDER_AGENT.md`. Run **Agent 2** in a separate frontend-focused Antigravity session booting via `AGENT.md` + `WEB_DEVELOPER_AGENT.md`.
2. **Enforce Stage-by-Stage Prompting:** Never ask Agent 1 to "build the entire villa in one prompt." Assign one Task ID at a time (`T-021`, then `T-022`, etc.) matching `TASK_TRACKER.md`, verifying the incremental `.blend` checkpoint after each module.
3. **Protect the Contract Membrane:** When Agent 2 reports a 3D asset bug, do NOT tell Agent 2 to "just patch it in Three.js." Confirm the ticket in `docs/06_ASSET_HANDOFF/ASSET_ISSUES.md` and hand that exact ticket ID to Agent 1 for a clean patch release (`v1.0.1`).
4. **Use Preview Renders as Ground Truth:** During Gate 1, compare Agent 1's `previews/CAM_Exterior_Hero.png` directly against your visual target (twilight mood, warm LED coves, marble veining, pool reflections). During Gate 2, compare Agent 2's real-browser screenshot against Agent 1's preview PNG.

---

## 2. Recommended Session Kickoff Prompts

### For Agent 1 (Blender 3D Production)
> "Boot according to `AGENT.md` and `docs/03_AI_ORCHESTRATION/BLENDER_AGENT.md`. Check `DECISIONS.md` and `TASK_TRACKER.md`. Execute Task `T-XXX` strictly following its registered spec in `docs/05_COMPONENT_LIBRARY/generated/3d_modules/` and `docs/06_ASSET_HANDOFF/ASSET_CONTRACT.md`. Report back using the mandatory Agent Execution Report format."

### For Agent 2 (3D Website Development)
> "Boot according to `AGENT.md` and `docs/03_AI_ORCHESTRATION/WEB_DEVELOPER_AGENT.md`. Read `contracts/project-config.json`, `DECISIONS.md`, and `TASK_TRACKER.md`. Inspect the active asset release first, then execute Task `T-XXX` in strict TypeScript following its `UI_CMP_*_SPEC.md`. Verify in a real browser before reporting completion."
